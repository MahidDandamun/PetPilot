import { create } from 'zustand';
import { ScheduleRecord, DeviceConfig } from '@/types/schedule';
import {
  getSchedules,
  insertSchedule,
  updateSchedule,
  deleteSchedule,
  getDeviceConfig,
  updateDeviceConfig as updateDeviceConfigDb
} from '@/services/database/scheduleQueries';
import { bleService } from '@/services/ble';
import { useDeviceStore } from './useDeviceStore';
import * as Haptics from 'expo-haptics';

interface ScheduleState {
  schedules: ScheduleRecord[];
  config: DeviceConfig;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchData: () => Promise<void>;
  addSchedule: (schedule: ScheduleRecord) => Promise<void>;
  editSchedule: (schedule: ScheduleRecord) => Promise<void>;
  toggleSchedule: (id: string) => Promise<void>;
  removeSchedule: (id: string) => Promise<void>;
  updateConfig: (config: DeviceConfig) => Promise<void>;
  syncIfConnected: () => Promise<void>;
}

const DEFAULT_CONFIG: DeviceConfig = { autoFeederEnabled: true, dailyLimitPortions: 10 };

export const useScheduleStore = create<ScheduleState>((set, get) => ({
  schedules: [],
  config: DEFAULT_CONFIG,
  isLoading: false,
  error: null,

  fetchData: async () => {
    set({ isLoading: true, error: null });
    try {
      const schedules = await getSchedules();
      const config = await getDeviceConfig();
      set({ schedules, config, isLoading: false });
    } catch (err) {
      console.error('[ScheduleStore] Error fetching data:', err);
      set({ error: 'Failed to load schedules.', isLoading: false });
    }
  },

  addSchedule: async (schedule) => {
    try {
      await insertSchedule(schedule);
      const schedules = await getSchedules();
      set({ schedules });
      get().syncIfConnected();
    } catch (err) {
      console.error('[ScheduleStore] addSchedule Error:', err);
      throw err;
    }
  },

  editSchedule: async (schedule) => {
    try {
      await updateSchedule(schedule);
      const schedules = await getSchedules();
      set({ schedules });
      get().syncIfConnected();
    } catch (err) {
      console.error('[ScheduleStore] editSchedule Error:', err);
      throw err;
    }
  },

  toggleSchedule: async (id) => {
    try {
      // Small trigger feedback on toggle click
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      const { schedules } = get();
      const existing = schedules.find((s) => s.id === id);
      if (!existing) return;

      const updated = { ...existing, enabled: !existing.enabled };
      await updateSchedule(updated);
      
      const newSchedules = await getSchedules();
      set({ schedules: newSchedules });
      get().syncIfConnected();
    } catch (err) {
      console.error('[ScheduleStore] toggleSchedule Error:', err);
    }
  },

  removeSchedule: async (id) => {
    try {
      await deleteSchedule(id);
      const schedules = await getSchedules();
      set({ schedules });
      get().syncIfConnected();
    } catch (err) {
      console.error('[ScheduleStore] removeSchedule Error:', err);
      throw err;
    }
  },

  updateConfig: async (newConfig) => {
    try {
      await updateDeviceConfigDb(newConfig);
      set({ config: newConfig });
      // Here you could sync config parameters to BLE if the protocol allows it.
      get().syncIfConnected();
    } catch (err) {
      console.error('[ScheduleStore] updateConfig Error:', err);
      throw err;
    }
  },

  // Internal helper to push state to BLE device
  syncIfConnected: async () => {
     // A hook shouldn't generally read another store outside React render tightly,
     // but in Zustand it's safe to read `getState` statically for side-effects:
     const { connectionStatus } = useDeviceStore.getState();
     
     if (connectionStatus === 'connected') {
        const { schedules } = get();
        await bleService.syncSchedules(schedules);
     }
  }
}));
