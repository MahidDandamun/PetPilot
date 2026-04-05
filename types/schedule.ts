export interface ScheduleRecord {
  id: string;
  timeHM: string; // HH:mm format, e.g., "08:30"
  portionSize: number;
  enabled: boolean;
}

export interface DeviceConfig {
  id?: string;
  autoFeederEnabled: boolean;
  dailyLimitPortions: number;
}
