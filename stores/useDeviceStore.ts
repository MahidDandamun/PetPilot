import { create } from 'zustand';
import { PetPilotDevice, DeviceStatus, ConnectionState } from '@/services/ble/types';

interface DeviceState {
  isScanning: boolean;
  connectedDevice: PetPilotDevice | null;
  availableDevices: PetPilotDevice[];
  connectionStatus: ConnectionState;
  deviceStatus: DeviceStatus | null;
  error: string | null;

  // Actions
  setIsScanning: (isScanning: boolean) => void;
  setConnectedDevice: (device: PetPilotDevice | null) => void;
  addAvailableDevice: (device: PetPilotDevice) => void;
  clearAvailableDevices: () => void;
  setConnectionStatus: (status: ConnectionState) => void;
  setDeviceStatus: (status: DeviceStatus | null) => void;
  setError: (error: string | null) => void;
}

export const useDeviceStore = create<DeviceState>((set) => ({
  isScanning: false,
  connectedDevice: null,
  availableDevices: [],
  connectionStatus: 'connected',
  deviceStatus: {
    batteryLevel: 85,
    foodLevelPercent: 62,
    lastFedTimestamp: Date.now() - 3600000 * 4,
    isDispensing: false,
    bowlFoodPercent: 10,
  },
  error: null,

  setIsScanning: (isScanning) => set({ isScanning }),
  
  setConnectedDevice: (device) => set({ connectedDevice: device }),
  
  addAvailableDevice: (newDevice) => 
    set((state) => {
      // Prevent duplicates based on device ID
      const exists = state.availableDevices.some((d) => d.id === newDevice.id);
      if (exists) return state;
      return { availableDevices: [...state.availableDevices, newDevice] };
    }),
    
  clearAvailableDevices: () => set({ availableDevices: [] }),
  
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  
  setDeviceStatus: (status) => set({ deviceStatus: status }),
  
  setError: (error) => set({ error }),
}));
