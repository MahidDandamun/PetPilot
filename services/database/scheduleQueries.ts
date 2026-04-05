import { getDB } from './db';
import { ScheduleRecord, DeviceConfig } from '@/types/schedule';

// =======================
// SCHEDULES
// =======================

export async function getSchedules(): Promise<ScheduleRecord[]> {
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
}

export async function insertSchedule(schedule: ScheduleRecord): Promise<void> {
  const db = await getDB();
  await db.runAsync(
    'INSERT INTO schedules (id, timeHM, portionSize, enabled) VALUES (?, ?, ?, ?)',
    schedule.id,
    schedule.timeHM,
    schedule.portionSize,
    schedule.enabled ? 1 : 0
  );
}

export async function updateSchedule(schedule: ScheduleRecord): Promise<void> {
  const db = await getDB();
  await db.runAsync(
    'UPDATE schedules SET timeHM = ?, portionSize = ?, enabled = ? WHERE id = ?',
    schedule.timeHM,
    schedule.portionSize,
    schedule.enabled ? 1 : 0,
    schedule.id
  );
}

export async function deleteSchedule(id: string): Promise<void> {
  const db = await getDB();
  await db.runAsync('DELETE FROM schedules WHERE id = ?', id);
}

// =======================
// DEVICE CONFIG
// =======================

export async function getDeviceConfig(): Promise<DeviceConfig> {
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
}

export async function updateDeviceConfig(config: DeviceConfig): Promise<void> {
  const db = await getDB();
  await db.runAsync(
    'UPDATE device_config SET autoFeederEnabled = ?, dailyLimitPortions = ? WHERE id = 1',
    config.autoFeederEnabled ? 1 : 0,
    config.dailyLimitPortions
  );
}
