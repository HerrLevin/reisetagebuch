import Capacitor

@objc(BackgroundLocationPlugin)
public class BackgroundLocationPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "BackgroundLocationPlugin"
    public let jsName = "BackgroundLocation"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
    ]

    @objc func start(_ call: CAPPluginCall) {
        guard let serverUrl = call.getString("serverUrl"), let token = call.getString("token") else {
            call.reject("serverUrl and token are required")
            return
        }
        let mode = call.getString("mode") ?? "significant"
        DispatchQueue.main.async {
            BackgroundLocationTracker.shared.start(serverUrl: serverUrl, token: token, mode: mode)
            call.resolve()
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            BackgroundLocationTracker.shared.stop()
            call.resolve()
        }
    }
}
