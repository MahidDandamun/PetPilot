import { bleService as realBleService } from './BleService';
import { mockBleService } from './MockBleService';
import { IBleService } from './types';

// IMPORTANT: Toggle this boolean to switch between the real BleManager and Mock logic.
// Set to true when iterating on UI in Expo Go or iOS Simulator.
// Set to false when compiling a native dev build to test real hardware.
export const USE_MOCK = true;

export const bleService: IBleService = USE_MOCK ? mockBleService : realBleService;
