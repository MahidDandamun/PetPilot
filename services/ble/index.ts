import { bleService as realBleService } from './BleService';
import { mockBleService } from './MockBleService';
import { IBleService } from './types';

// IMPORTANT: Respect the environment variable for demo mode
// This allows toggling mock services for hosting/demonstration purposes
export const USE_MOCK = process.env.EXPO_PUBLIC_DEMO_MODE === 'true';

export const bleService: IBleService = USE_MOCK ? mockBleService : realBleService;

