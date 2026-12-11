import CoreLocation
import UIKit

// Background location history. Significant location changes (~500 m,
// cell/Wi-Fi based) always run: iOS relaunches the app for them even after it
// was terminated, without a WebView, so this posts to the API natively. The
// more frequent modes add standard updates on top, which iOS pauses while
// stationary; the next significant change resumes them.
final class BackgroundLocationTracker: NSObject, CLLocationManagerDelegate {
    static let shared = BackgroundLocationTracker()
    // mode -> accuracy, distance filter (m), minimum seconds between posts
    private static let modes: [String: (accuracy: CLLocationAccuracy, distance: CLLocationDistance, interval: TimeInterval)] = [
        "balanced": (kCLLocationAccuracyHundredMeters, 100, 5 * 60),
        "precise": (kCLLocationAccuracyNearestTenMeters, 50, 60),
    ]
    private let manager = CLLocationManager()
    private let defaults = UserDefaults.standard
    private var lastSent: Date?

    override init() {
        super.init()
        manager.delegate = self
    }

    func start(serverUrl: String, token: String, mode: String) {
        defaults.set(serverUrl, forKey: "backgroundLocationServerUrl")
        defaults.set(token, forKey: "backgroundLocationToken")
        defaults.set(mode, forKey: "backgroundLocationMode")
        manager.requestAlwaysAuthorization()
        apply(mode)
    }

    func stop() {
        manager.stopMonitoringSignificantLocationChanges()
        manager.stopUpdatingLocation()
        manager.allowsBackgroundLocationUpdates = false
        defaults.removeObject(forKey: "backgroundLocationServerUrl")
        defaults.removeObject(forKey: "backgroundLocationToken")
        defaults.removeObject(forKey: "backgroundLocationMode")
    }

    // A background relaunch only delivers the update once monitoring is restarted.
    func resume() {
        if defaults.string(forKey: "backgroundLocationToken") != nil {
            apply(defaults.string(forKey: "backgroundLocationMode"))
        }
    }

    private func apply(_ mode: String?) {
        manager.startMonitoringSignificantLocationChanges()
        guard let settings = mode.flatMap({ Self.modes[$0] }) else {
            manager.stopUpdatingLocation()
            manager.allowsBackgroundLocationUpdates = false
            return
        }
        manager.desiredAccuracy = settings.accuracy
        manager.distanceFilter = settings.distance
        manager.allowsBackgroundLocationUpdates = true
        manager.pausesLocationUpdatesAutomatically = true
        manager.startUpdatingLocation()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        let mode = defaults.string(forKey: "backgroundLocationMode")
        if let settings = mode.flatMap({ Self.modes[$0] }) {
            // No-op while running; restarts updates after an automatic pause.
            manager.startUpdatingLocation()
            if let lastSent, Date().timeIntervalSince(lastSent) < settings.interval { return }
        }

        guard let location = locations.last,
              let serverUrl = defaults.string(forKey: "backgroundLocationServerUrl"),
              let token = defaults.string(forKey: "backgroundLocationToken"),
              var components = URLComponents(string: "\(serverUrl)/api/locations/history") else { return }
        components.queryItems = [
            URLQueryItem(name: "latitude", value: String(location.coordinate.latitude)),
            URLQueryItem(name: "longitude", value: String(location.coordinate.longitude)),
        ]
        guard let url = components.url else { return }
        lastSent = Date()

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        request.setValue("true", forHTTPHeaderField: "X-RTB-ALLOW-HISTORY")

        // Keep the app alive until the request finishes; failures are dropped.
        var task = UIBackgroundTaskIdentifier.invalid
        task = UIApplication.shared.beginBackgroundTask { UIApplication.shared.endBackgroundTask(task) }
        URLSession.shared.dataTask(with: request) { _, _, _ in
            UIApplication.shared.endBackgroundTask(task)
        }.resume()
    }
}
