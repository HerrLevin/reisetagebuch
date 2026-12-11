import { getServerUrl, isNative } from '@/Services/ServerConfig';
import { useAuthStore } from '@/stores/auth';
import { useLocationHistoryStore } from '@/stores/locationHistory';
import { registerPlugin } from '@capacitor/core';
import { watch } from 'vue';

// Native plugin: ios/App/App/BackgroundLocationTracker.swift (significant
// location changes) and android/app/src/main/java/ch/reisetagebu/beta/BackgroundLocationPlugin.kt
// (fused location, balanced power). The WebView doesn't run in the
// background, so the native side posts to /locations/history itself.
const BackgroundLocation = registerPlugin<{
    start(options: {
        serverUrl: string;
        token: string;
        mode: string;
    }): Promise<void>;
    stop(): Promise<void>;
}>('BackgroundLocation');

// Runs immediately, so every app start re-registers (Android drops the
// registration on reboot) and hands the native side the current token.
export function initBackgroundLocation(): void {
    if (!isNative()) {
        return;
    }

    const auth = useAuthStore();
    const history = useLocationHistoryStore();
    watch(
        () => [auth.token, history.allowHistory, history.backgroundMode],
        async ([token, allowHistory, mode]) => {
            try {
                if (token && allowHistory && mode) {
                    await BackgroundLocation.start({
                        serverUrl: await getServerUrl(),
                        token: token as string,
                        mode: mode as string,
                    });
                } else {
                    await BackgroundLocation.stop();
                }
            } catch (e) {
                console.warn('Background location unavailable', e);
            }
        },
        { immediate: true },
    );
}
