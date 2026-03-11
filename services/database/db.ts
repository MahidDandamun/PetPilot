import * as SQLite from 'expo-sqlite';
import { runMigrations } from './migrations';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDB(): Promise<SQLite.SQLiteDatabase> {
  if (dbInstance) {
    return dbInstance;
  }

  // Open the SQLite database asynchronously (SDK 55 pattern)
  dbInstance = await SQLite.openDatabaseAsync('petpilot.db');
  
  // Ensure foreign keys are enabled if needed
  await dbInstance.execAsync('PRAGMA foreign_keys = ON;');
  
  // Run schema migrations
  await runMigrations(dbInstance);

  return dbInstance;
}
