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

  console.log(`[DB] Current Schema Version: ${currentVersion}`);

  // Migration 1: Initial schema for feeds
  if (currentVersion < 1) {
    console.log('[DB] Running Migration 1: Create feeds table');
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

  // Future migrations go here (if version < 2, etc.)
}
