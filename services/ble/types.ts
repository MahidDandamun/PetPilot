import { Device } from 'react-native-ble-plx';

export interface PetPilotDevice {
  id: string;
  name: string | null;
  rssi: number | null;
  // Hold the native device reference internally but expose clean data
  _nativeDevice?: Device; 
}

export interface DeviceStatus {
  batteryLevel: number;
  foodLevelPercent: number;
  lastFedTimestamp: number | null;
  isDispensing: boolean;
  bowlFoodPercent?: number;
}

export type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'disconnecting';

export interface IBleService {
  init(): void;
  destroy(): void;
  requestPermissions(): Promise<boolean>;
  
  startScan(onDeviceFound: (device: PetPilotDevice) => void): void;
  stopScan(): void;
  
  connect(deviceId: string): Promise<PetPilotDevice>;
  disconnect(): Promise<void>;
  
  // Listeners
  onDeviceDisconnected(listener: () => void): void;
  onStatusUpdated(listener: (status: DeviceStatus) => void): void;
  
  // Commands
  sendFeedCommand(portionSize?: number): Promise<boolean>;
  readStatus(): Promise<DeviceStatus | null>;
  
  // Phase 4 Commands
  syncSchedules(schedules: import('../../types/schedule').ScheduleRecord[]): Promise<boolean>;
  sendCalibrationCommand(step: CalibrationStep, knownWeight?: number): Promise<boolean>;
}

export type CalibrationStep = 'initial' | 'tare' | 'calibrate' | 'done';
