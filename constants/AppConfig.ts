/**
 * Global app configuration constants
 */

export const IS_DEMO_MODE = process.env.EXPO_PUBLIC_DEMO_MODE === 'true';

export const APP_CONFIG = {
  isDemoMode: IS_DEMO_MODE,
  version: '1.0.0', // Sync this with app.json manually or via script if needed
} as const;
