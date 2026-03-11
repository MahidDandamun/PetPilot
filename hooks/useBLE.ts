import { IBleService, PetPilotDevice } from '@/services/ble/types';
import { useDeviceStore } from '@/stores/useDeviceStore';
import { useCallback, useEffect } from 'react';

// IMPORTANT: Toggle this boolean to switch between the real BleManager and Mock logic.
// Set to true when iterating on UI in Expo Go or iOS Simulator.
// Set to false when compiling a native dev build to test real hardware.
const USE_MOCK = false;

let bleService: IBleService;

if (USE_MOCK) {
  bleService = require('@/services/ble/MockBleService').mockBleService;
} else {
  bleService = require('@/services/ble/BleService').bleService;
}

export function useBLE() {
  const {
    setIsScanning,
    addAvailableDevice,
    clearAvailableDevices,
    setConnectedDevice,
    setConnectionStatus,
    setDeviceStatus,
    setError,
    connectionStatus,
    connectedDevice,
    isScanning,
  } = useDeviceStore();

  // Initialize service on mount
  useEffect(() => {
    bleService.init();

    bleService.onDeviceDisconnected(() => {
      setConnectionStatus('disconnected');
      setConnectedDevice(null);
      setDeviceStatus(null);
    });

    bleService.onStatusUpdated((status) => {
      setDeviceStatus(status);
    });

    return () => {
      // Typically, we don't want to destroy the BLE connection automatically
      // when a hook unmounts unless explicitly leaving the app. 
      // bleService.destroy(); 
    };
  }, []);

  const startScan = useCallback(async () => {
    clearAvailableDevices();
    setError(null);

    // Request permission first
    const hasPermission = await bleService.requestPermissions();
    if (!hasPermission) {
      setError('Bluetooth permissions are required to find your feeder.');
      return;
    }

    setIsScanning(true);

    try {
      bleService.startScan((device: PetPilotDevice) => {
        addAvailableDevice(device);
      });
    } catch (err) {
      setError('Failed to start scanning. Is Bluetooth powered on?');
      setIsScanning(false);
    }
  }, []);

  const stopScan = useCallback(() => {
    bleService.stopScan();
    setIsScanning(false);
  }, []);

  const connectToDevice = useCallback(async (device: PetPilotDevice) => {
    try {
      stopScan();
      setConnectionStatus('connecting');
      setError(null);

      const connected = await bleService.connect(device.id);

      setConnectedDevice(connected);
      setConnectionStatus('connected');

      // Auto-fetch initial status after connecting
      const initialStatus = await bleService.readStatus();
      if (initialStatus) {
        setDeviceStatus(initialStatus);
      }

      return true;
    } catch (err: any) {
      setError(err?.message || 'Failed to connect to device');
      setConnectionStatus('disconnected');
      return false;
    }
  }, [stopScan]);

  const disconnectDevice = useCallback(async () => {
    try {
      setConnectionStatus('disconnecting');
      await bleService.disconnect();
      // Store resets are handled by `onDeviceDisconnected` callback
    } catch (err) {
      console.warn('Error during explicit disconnect', err);
    }
  }, []);

  const sendFeedCommand = useCallback(async (portions: number = 1) => {
    if (connectionStatus !== 'connected') {
      setError('Cannot feed: Device is not connected');
      return false;
    }

    try {
      return await bleService.sendFeedCommand(portions);
    } catch (err: any) {
      setError(err?.message || 'Failed to send feed command');
      return false;
    }
  }, [connectionStatus]);

  return {
    startScan,
    stopScan,
    connectToDevice,
    disconnectDevice,
    sendFeedCommand,
    isScanning,
    connectionStatus,
    connectedDevice,
  };
}
