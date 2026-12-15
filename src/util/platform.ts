import { Capacitor } from '@capacitor/core';

export type AppPlatform = 'web' | 'ios' | 'android' | 'unknown';

const PLATFORM_SESSION_KEY = 'platform.reported';
const USER_AGENT_TOKEN = /MeApunto-(ios|android)/i;

declare global {
    interface Window {
        __MEAPUNTO_PLATFORM__?: string;
        __HEXENTA_PLATFORM__?: string;
    }
}

const normalizeNative = (value: string | undefined | null): AppPlatform | null => {
    if (!value) return null;
    const normalized = value.trim().toLowerCase();
    if (normalized === 'ios') return 'ios';
    if (normalized === 'android') return 'android';
    return null;
};

/**
 * Detects where the app is running:
 * - Capacitor native build -> "ios" / "android"
 * - WebView shell (Expo/Hexenta app) -> "ios" / "android" (via injected marker or UA token)
 * - Any browser, desktop or mobile (including iOS Safari/Chrome) -> "web"
 * - Anything else (SSR, tests, etc.) -> "unknown"
 */
export const detectPlatform = (): AppPlatform => {
    if (typeof window === 'undefined') return 'unknown';
    try {
        // 1. Capacitor native shell (Android/iOS app built from this frontend)
        if (Capacitor.isNativePlatform()) {
            const nativePlatform = normalizeNative(Capacitor.getPlatform());
            if (nativePlatform) return nativePlatform;
            return 'unknown';
        }

        // 2. Native WebView shell (Hexenta/Expo iOS app wrapping this web)
        const injected = normalizeNative(window.__MEAPUNTO_PLATFORM__) ?? normalizeNative(window.__HEXENTA_PLATFORM__);
        if (injected) return injected;

        // 3. User-agent token set by the WebView shell
        const uaMatch = typeof navigator !== 'undefined'
            ? USER_AGENT_TOKEN.exec(navigator.userAgent)
            : null;
        if (uaMatch) {
            const uaPlatform = normalizeNative(uaMatch[1]);
            if (uaPlatform) return uaPlatform;
        }

        // 4. Regular browser (desktop or mobile) -> web
        return 'web';
    } catch {
        return 'web';
    }
};

/** Reports the current platform to the backend once per browser/app session. */
export const reportPlatform = async (urlRequest: string): Promise<void> => {
    if (typeof window === 'undefined') return;
    try {
        if (sessionStorage.getItem(PLATFORM_SESSION_KEY)) return;
    } catch {
        // Storage unavailable: still try to report on this load.
    }

    const platform = detectPlatform();
    try {
        await fetch(urlRequest + 'platform', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ platform }),
        });
        try {
            sessionStorage.setItem(PLATFORM_SESSION_KEY, '1');
        } catch {
            // Ignore storage errors.
        }
    } catch {
        // Reporting must never break the app.
    }
};
