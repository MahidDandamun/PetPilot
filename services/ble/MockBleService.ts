import { IBleService, PetPilotDevice, DeviceStatus } from './types';
import { BLE_CONSTANTS } from '../../constants/ble.constants';

// A mock service for testing on Simulators (which lack Bluetooth hardware)
export class MockBleService implements IBleService {
  private isConnected = false;
  private isScanning = false;
  
  private disconnectCallback?: () => void;
  private statusCallback?: (status: DeviceStatus) => void;
  
  private mockStatusInterval?: NodeJS.Timeout;

  init() {
    // console.log('[MockBLE] Initialized');
  }

  destroy() {
    this.stopScan();
    this.disconnect();
    // console.log('[MockBLE] Destroyed');
  }

  async requestPermissions(): Promise<boolean> {
    // console.log('[MockBLE] Permissions granted automatically');
    return true; // Always grant in mock mode
  }

  startScan(onDeviceFound: (device: PetPilotDevice) => void) {
    // console.log('[MockBLE] Scanning started...');
    this.isScanning = true;

    // Simulate discovering devices over time
    setTimeout(() => {
      if (!this.isScanning) return;
      onDeviceFound({ id: 'MOCK_ID_1', name: 'PetPilot Feeder X', rssi: -45 });
    }, 1500);

    setTimeout(() => {
      if (!this.isScanning) return;
      onDeviceFound({ id: 'MOCK_ID_2', name: 'PetPilot Feeder Y', rssi: -60 });
    }, 3000);
  }

  stopScan() {
    // console.log('[MockBLE] Scanning stopped');
    this.isScanning = false;
  }

  async connect(deviceId: string): Promise<PetPilotDevice> {
    // console.log(`[MockBLE] Connecting to ${deviceId}...`);
    this.stopScan();
    
    return new Promise((resolve) => {
      setTimeout(() => {
        this.isConnected = true;
        
        // Start simulating status updates
        this.mockStatusInterval = setInterval(() => {
          if (this.statusCallback) {
             this.statusCallback({
                batteryLevel: Math.floor(Math.random() * (100 - 80 + 1)) + 80,
                foodLevelPercent: Math.floor(Math.random() * (100 - 30 + 1)) + 30,
                lastFedTimestamp: Date.now() - 7200000,
                isDispensing: false,
             });
          }
        }, 5000);

        resolve({ id: deviceId, name: 'Mock PetPilot', rssi: -50 });
      }, 2000); // Simulate connection delay
    });
  }

  async disconnect(): Promise<void> {
    // console.log('[MockBLE] Disconnecting...');
    if (this.isConnected) {
      this.isConnected = false;
      if (this.mockStatusInterval) clearInterval(this.mockStatusInterval);
      
      setTimeout(() => {
         if (this.disconnectCallback) this.disconnectCallback();
      }, 500);
    }
  }

  onDeviceDisconnected(listener: () => void) {
    this.disconnectCallback = listener;
  }

  onStatusUpdated(listener: (status: DeviceStatus) => void) {
    this.statusCallback = listener;
  }

  async sendFeedCommand(portionSize: number = 1): Promise<boolean> {
    // console.log(`[MockBLE] Sending feed command: ${portionSize} portion(s)`);
    if (!this.isConnected) throw new Error('Not connected');
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // console.log('[MockBLE] Feed command acknowledged');
        resolve(true);
      }, 1000);
    });
  }

  async readStatus(): Promise<DeviceStatus | null> {
    if (!this.isConnected) return null;
    return {
      batteryLevel: 99,
      foodLevelPercent: 50,
      lastFedTimestamp: Date.now() - 3600000,
      isDispensing: false,
    };
  }

  async syncSchedules(schedules: import('../../types/schedule').ScheduleRecord[]): Promise<boolean> {
    // console.log(`[MockBLE] Syncing ${schedules.length} schedules`);
    if (!this.isConnected) throw new Error('Not connected');
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 1000);
    });
  }

  async sendCalibrationCommand(step: import('./types').CalibrationStep, knownWeight?: number): Promise<boolean> {
    // console.log(`[MockBLE] Sending calibration step: ${step}`, knownWeight ? `with weight ${knownWeight}g` : '');
    if (!this.isConnected) throw new Error('Not connected');
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 1000);
    });
  }
}

// Export a singleton instance
export const mockBleService = new MockBleService();
