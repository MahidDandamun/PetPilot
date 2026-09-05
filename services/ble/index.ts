import { mockBleService } from "./MockBleService";
import { IBleService } from "./types";

// Always use the mock BLE service in this build (real native BLE removed)
export const bleService: IBleService = mockBleService;
