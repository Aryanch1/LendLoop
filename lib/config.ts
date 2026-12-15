import Constants from 'expo-constants';
/**
 * LendLoop runtime config. The Java backend (backend/, Spring Boot)
 * serves POST /api/message and calls Gemini server side when it is
 * hosted. On web the app tries the same-origin /api path; on native,
 * EXPO_PUBLIC_API_URL is the deployed origin. When the endpoint does
 * not answer with live output, the app falls back to its on-device
 * demo message writer (lib/demoMessage.ts) and labels the result
 * DEMO. The Gemini key lives server-side only, never in app code.
 */
export const API_BASE = (process.env.EXPO_PUBLIC_API_URL ?? '').trim().replace(/\/$/, '');
export const API_BASE_DEFAULT = '';
export const backendUrl: string = API_BASE;
export const firebaseConfigured = false;
export const aiMode: 'live' | 'demo' = 'demo';
export const appName: string = Constants.expoConfig?.name ?? 'LendLoop';
export const appVersion: string = Constants.expoConfig?.version ?? '1.0.0';
