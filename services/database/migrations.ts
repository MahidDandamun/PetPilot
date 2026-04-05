import * as SQLite from 'expo-sqlite';

export async function runMigrations(db: SQLite.SQLiteDatabase) {
  // Create a table to track current database version
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS schema_version (
      version INTEGER PRIMARY KEY NOT NULL
    );
  `);

  const currentVersionResult = await db.getAllAsync<{ version: number }>('SELECT version FROM schema_version LIMIT 1;');
  const currentVersion = currentVersionResult.length > 0 ? currentVersionResult[0].version : 0;

  // console.log(`[DB] Current Schema Version: ${currentVersion}`);

  // Migration 1: Initial schema for feeds
  if (currentVersion < 1) {
    // console.log('[DB] Running Migration 1: Create feeds table');
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS feeds (
        id TEXT PRIMARY KEY NOT NULL,
        timestamp INTEGER NOT NULL,
        portionSize INTEGER NOT NULL,
        status TEXT NOT NULL
      );
    `);

    if (currentVersion === 0) {
      await db.runAsync('INSERT INTO schema_version (version) VALUES (1);');
    } else {
      await db.runAsync('UPDATE schema_version SET version = 1;');
    }
  }

  // Migration 2: Schedules and Device Config
  if (currentVersion < 2) {
    // console.log('[DB] Running Migration 2: Create schedules & config tables');
    
    // Schedules Table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS schedules (
        id TEXT PRIMARY KEY NOT NULL,
        timeHM TEXT NOT NULL,
        portionSize INTEGER NOT NULL,
        enabled INTEGER NOT NULL
      );
    `);

    // Device Config Table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS device_config (
        id INTEGER PRIMARY KEY NOT NULL,
        autoFeederEnabled INTEGER NOT NULL DEFAULT 1,
        dailyLimitPortions INTEGER NOT NULL DEFAULT 10
      );
    `);

    // Insert Default Config Row
    await db.execAsync(`
      INSERT OR IGNORE INTO device_config (id, autoFeederEnabled, dailyLimitPortions)
      VALUES (1, 1, 10);
    `);

    await db.runAsync('UPDATE schema_version SET version = 2;');
  }

  // Future migrations go here...
}
