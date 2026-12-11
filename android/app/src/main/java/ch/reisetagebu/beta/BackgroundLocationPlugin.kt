package ch.reisetagebu.beta

import android.Manifest
import android.app.PendingIntent
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import androidx.core.app.ActivityCompat
import androidx.core.app.NotificationChannelCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.google.android.gms.location.LocationRequest
import com.google.android.gms.location.LocationResult
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

private const val PREFS = "background_location"

/**
 * Background location history, mirroring the iOS BackgroundLocationTracker in
 * BackgroundLocationTracker.swift.
 *
 * Updates arrive via a PendingIntent broadcast, so they keep coming while the
 * app (and its WebView) isn't running; the receiver posts them to the API
 * itself. Android throttles background deliveries to a few per hour, so the
 * more frequent modes also run BackgroundLocationService, whose foreground
 * notification lifts that limit.
 */
@CapacitorPlugin(name = "BackgroundLocation")
class BackgroundLocationPlugin : Plugin() {
    @PluginMethod
    fun start(call: PluginCall) {
        val serverUrl = call.getString("serverUrl")
        val token = call.getString("token")
        if (serverUrl == null || token == null) {
            call.reject("serverUrl and token are required")
            return
        }
        val mode = call.getString("mode") ?: "significant"

        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putString("serverUrl", serverUrl)
            .putString("token", token)
            .apply()

        // Android 11+ ignores a background request made together with the
        // foreground one, so ask for them one after another (across app starts).
        val permission = when {
            !granted(Manifest.permission.ACCESS_COARSE_LOCATION) -> Manifest.permission.ACCESS_FINE_LOCATION
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && !granted(Manifest.permission.ACCESS_BACKGROUND_LOCATION) ->
                Manifest.permission.ACCESS_BACKGROUND_LOCATION
            else -> null
        }
        permission?.let { ActivityCompat.requestPermissions(activity, arrayOf(it), 0) }

        val request = when (mode) {
            "precise" -> LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 60 * 1000L)
                .setMinUpdateDistanceMeters(50f)
            "balanced" -> LocationRequest.Builder(Priority.PRIORITY_BALANCED_POWER_ACCURACY, 5 * 60 * 1000L)
                .setMinUpdateIntervalMillis(2 * 60 * 1000L)
                .setMinUpdateDistanceMeters(100f)
            else -> LocationRequest.Builder(Priority.PRIORITY_BALANCED_POWER_ACCURACY, 15 * 60 * 1000L)
                .setMinUpdateIntervalMillis(5 * 60 * 1000L)
                .setMinUpdateDistanceMeters(200f)
        }.build()
        try {
            LocationServices.getFusedLocationProviderClient(context)
                .requestLocationUpdates(request, pendingIntent(context))
        } catch (e: SecurityException) {
            call.reject("Location permission missing")
            return
        }

        val service = Intent(context, BackgroundLocationService::class.java)
        if (mode == "significant") {
            context.stopService(service)
        } else {
            ContextCompat.startForegroundService(context, service)
        }
        call.resolve()
    }

    @PluginMethod
    fun stop(call: PluginCall) {
        LocationServices.getFusedLocationProviderClient(context).removeLocationUpdates(pendingIntent(context))
        context.stopService(Intent(context, BackgroundLocationService::class.java))
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().clear().apply()
        call.resolve()
    }

    private fun granted(permission: String) =
        ContextCompat.checkSelfPermission(context, permission) == PackageManager.PERMISSION_GRANTED

    private fun pendingIntent(context: Context): PendingIntent = PendingIntent.getBroadcast(
        context,
        0,
        Intent(context, BackgroundLocationReceiver::class.java),
        // Must be mutable so the fused provider can attach the location result.
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE,
    )
}

/** Does nothing but hold the foreground notification that exempts the app from background location throttling. */
class BackgroundLocationService : Service() {
    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        NotificationManagerCompat.from(this).createNotificationChannel(
            NotificationChannelCompat.Builder("background_location", NotificationManagerCompat.IMPORTANCE_LOW)
                .setName(getString(R.string.background_location_channel))
                .build()
        )
        val notification = NotificationCompat.Builder(this, "background_location")
            .setSmallIcon(android.R.drawable.ic_menu_mylocation)
            .setContentTitle(getString(R.string.background_location_notification))
            .setOngoing(true)
            .setContentIntent(
                PendingIntent.getActivity(
                    this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE,
                )
            )
            .build()
        try {
            ServiceCompat.startForeground(this, 1, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION)
        } catch (e: Exception) {
            // Android 14+ refuses a location service without location permission.
            stopSelf()
        }
        return START_STICKY
    }
}

class BackgroundLocationReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val location = LocationResult.extractResult(intent)?.lastLocation ?: return
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        val serverUrl = prefs.getString("serverUrl", null) ?: return
        val token = prefs.getString("token", null) ?: return

        val pending = goAsync()
        thread {
            try {
                val url = URL("$serverUrl/api/locations/history?latitude=${location.latitude}&longitude=${location.longitude}")
                (url.openConnection() as HttpURLConnection).run {
                    requestMethod = "POST"
                    setRequestProperty("Authorization", "Bearer $token")
                    setRequestProperty("Accept", "application/json")
                    setRequestProperty("X-RTB-ALLOW-HISTORY", "true")
                    responseCode
                    disconnect()
                }
            } catch (e: Exception) {
                // shortcut: points sent while offline are dropped, queue them if gaps hurt
            } finally {
                pending.finish()
            }
        }
    }
}
