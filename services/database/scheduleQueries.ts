import { getDB } from './db';
import { ScheduleRecord, DeviceConfig } from '@/types/schedule';

// =======================
// SCHEDULES
// =======================

export async function getSchedules(): Promise<ScheduleRecord[]> {
  try {
    const db = await getDB();
    const rows = await db.getAllAsync<{ id: string; timeHM: string; portionSize: number; enabled: number }>(
      'SELECT * FROM schedules ORDER BY timeHM ASC'
    );

    return rows.map((row) => ({
      id: row.id,
      timeHM: row.timeHM,
      portionSize: row.portionSize,
      enabled: Boolean(row.enabled),
    }));
  } catch (err) {
    console.error('getSchedules Error:', err);
    throw err;
  }
}

export async function insertSchedule(schedule: ScheduleRecord): Promise<void> {
  try {
    const db = await getDB();
    await db.runAsync(
      'INSERT INTO schedules (id, timeHM, portionSize, enabled) VALUES (?, ?, ?, ?)',
      schedule.id,
      schedule.timeHM,
      schedule.portionSize,
      schedule.enabled ? 1 : 0
    );
  } catch (err) {
    console.error('insertSchedule Error:', err);
    throw err;
  }
}

export async function updateSchedule(schedule: ScheduleRecord): Promise<void> {
  try {
    const db = await getDB();
    await db.runAsync(
      'UPDATE schedules SET timeHM = ?, portionSize = ?, enabled = ? WHERE id = ?',
      schedule.timeHM,
      schedule.portionSize,
      schedule.enabled ? 1 : 0,
      schedule.id
    );
  } catch (err) {
    console.error('updateSchedule Error:', err);
    throw err;
  }
}

export async function deleteSchedule(id: string): Promise<void> {
  try {
    const db = await getDB();
    await db.runAsync('DELETE FROM schedules WHERE id = ?', id);
  } catch (err) {
    console.error('deleteSchedule Error:', err);
    throw err;
  }
}

// =======================
// DEVICE CONFIG
// =======================

export async function getDeviceConfig(): Promise<DeviceConfig> {
  try {
    const db = await getDB();
    const row = await db.getFirstAsync<{ autoFeederEnabled: number; dailyLimitPortions: number }>(
      'SELECT autoFeederEnabled, dailyLimitPortions FROM device_config WHERE id = 1 LIMIT 1'
    );

    if (!row) {
      // Fallback if DB is missing row 1 for some reason
      return { autoFeederEnabled: true, dailyLimitPortions: 10 };
    }

    return {
      autoFeederEnabled: Boolean(row.autoFeederEnabled),
      dailyLimitPortions: row.dailyLimitPortions,
    };
  } catch (err) {
    console.error('getDeviceConfig Error:', err);
    throw err;
  }
}

export async function updateDeviceConfig(config: DeviceConfig): Promise<void> {
  try {
    const db = await getDB();
    await db.runAsync(
      'UPDATE device_config SET autoFeederEnabled = ?, dailyLimitPortions = ? WHERE id = 1',
      config.autoFeederEnabled ? 1 : 0,
      config.dailyLimitPortions
    );
  } catch (err) {
    console.error('updateDeviceConfig Error:', err);
    throw err;
  }
}
