import { BleManager, Device, State, Subscription } from 'react-native-ble-plx';
import { PermissionsAndroid, Platform } from 'react-native';
import { IBleService, PetPilotDevice, DeviceStatus } from './types';
import { BLE_CONSTANTS } from '../../constants/ble.constants';

export class BleService implements IBleService {
  private manager: BleManager | null = null;
  private connectedDevice: Device | null = null;
  private stateSubscription?: Subscription;
  private disconnectSubscription?: Subscription;

  private disconnectCallback?: () => void;
  private statusCallback?: (status: DeviceStatus) => void;

  init() {
    if (!this.manager) {
      this.manager = new BleManager();
    }
  }

  destroy() {
    this.stopScan();
    this.disconnect().finally(() => {
      this.manager?.destroy();
      this.manager = null;
    });
  }

  async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);
        
        return (
          grants['android.permission.BLUETOOTH_CONNECT'] === PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.BLUETOOTH_SCAN'] === PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.ACCESS_FINE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED
        );
      } catch (err) {
        // console.warn('Failed to request permissions', err);
        return false;
      }
    }
    // iOS is handled automatically by the OS via Info.plist config
    return true;
  }

  startScan(onDeviceFound: (device: PetPilotDevice) => void) {
    if (!this.manager) throw new Error('BleManager not initialized');

    this.stateSubscription = this.manager.onStateChange((state) => {
      if (state === State.PoweredOn) {
        this.manager?.startDeviceScan(null, null, (error, device) => {
          if (error) {
            // console.error('BLE Scan Error:', error);
            return;
          }

          if (device && device.name?.startsWith(BLE_CONSTANTS.DEVICE_NAME_PREFIX)) {
            onDeviceFound({
              id: device.id,
              name: device.name,
              rssi: device.rssi,
              _nativeDevice: device,
            });
          }
        });
        this.stateSubscription?.remove();
      }
    }, true);
  }

  stopScan() {
    this.manager?.stopDeviceScan();
  }

  async connect(deviceId: string): Promise<PetPilotDevice> {
    if (!this.manager) throw new Error('BleManager not initialized');

    this.stopScan();

    try {
      const device = await this.manager.connectToDevice(deviceId, {
        timeout: 10000,
      });

      await device.discoverAllServicesAndCharacteristics();
      this.connectedDevice = device;

      this.disconnectSubscription = device.onDisconnected((error, dev) => {
        // console.log('Device Disconnected', error);
        this.connectedDevice = null;
        if (this.disconnectCallback) this.disconnectCallback();
      });

      return {
        id: device.id,
        name: device.name,
        rssi: device.rssi,
        _nativeDevice: device,
      };
    } catch (error) {
      // console.error('Failed to connect', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.connectedDevice) {
      this.disconnectSubscription?.remove();
      await this.connectedDevice.cancelConnection();
      this.connectedDevice = null;
      if (this.disconnectCallback) this.disconnectCallback();
    }
  }

  onDeviceDisconnected(listener: () => void) {
    this.disconnectCallback = listener;
  }

  onStatusUpdated(listener: (status: DeviceStatus) => void) {
    this.statusCallback = listener;
  }

  async sendFeedCommand(portionSize: number = 1): Promise<boolean> {
    if (!this.connectedDevice) throw new Error('No device connected');
    
    // Example: Convert payload to Base64 (Using placeholder logic here)
    // REAL implementation requires writing correct bytes per ESP32 spec
    try {
      // await this.connectedDevice.writeCharacteristicWithResponseForService(
      //   BLE_CONSTANTS.PETPILOT_SERVICE_UUID,
      //   BLE_CONSTANTS.COMMAND_CHAR_UUID,
      //   btoa('FEED_NOW:1')
      // );
      // console.log(`Command sent: Feed ${portionSize} portions`);
      return true;
    } catch (error) {
       // console.error('Failed to send Feed command', error);
       return false;
    }
  }

  async readStatus(): Promise<DeviceStatus | null> {
    if (!this.connectedDevice) return null;

    try {
       // REAL implementation: read characteristic and decode base64
       // const char = await this.connectedDevice.readCharacteristicForService(...)
       return {
         batteryLevel: 85,
         foodLevelPercent: 60,
         lastFedTimestamp: Date.now() - 3600000,
         isDispensing: false,
       };
    } catch (error) {
       // console.error('Failed to read status', error);
       return null;
    }
  }

  async syncSchedules(schedules: import('../../types/schedule').ScheduleRecord[]): Promise<boolean> {
    if (!this.connectedDevice) throw new Error('No device connected');
    try {
      // console.log('Sending Schedules to ESP32:', schedules);
      return true;
    } catch(err) {
      // console.error('Failed to sync schedules', err);
      return false;
    }
  }

  async sendCalibrationCommand(step: import('./types').CalibrationStep, knownWeight?: number): Promise<boolean> {
    if (!this.connectedDevice) throw new Error('No device connected');
    try {
      // console.log(`Sending calibration step ${step}`, knownWeight ? `with weight ${knownWeight}g` : '');
      return true;
    } catch(err) {
      // console.error('Failed to send calibration command', err);
      return false;
    }
  }
}

export const bleService = new BleService();
