import { getDB } from './db';

export interface FeedRecord {
  id: string;
  timestamp: number;
  portionSize: number;
  status: 'success' | 'error' | 'missed';
}

export interface FeedStats {
  totalFed: number;
  successRate: number;
  missedCount: number;
  totalPortions: number;
}

export async function insertFeedRecord(record: FeedRecord): Promise<void> {
  const db = await getDB();
  await db.runAsync(
    'INSERT INTO feeds (id, timestamp, portionSize, status) VALUES (?, ?, ?, ?)',
    record.id,
    record.timestamp,
    record.portionSize,
    record.status
  );
}

export async function getFeedHistory(limit: number = 50, offset: number = 0, days?: number): Promise<FeedRecord[]> {
  const db = await getDB();
  
  if (days !== undefined) {
    const cutoffTime = Date.now() - (days * 24 * 60 * 60 * 1000);
    const rows = await db.getAllAsync<FeedRecord>(
      'SELECT * FROM feeds WHERE timestamp >= ? ORDER BY timestamp DESC LIMIT ? OFFSET ?',
      cutoffTime,
      limit,
      offset
    );
    return rows;
  }
  
  const rows = await db.getAllAsync<FeedRecord>(
    'SELECT * FROM feeds ORDER BY timestamp DESC LIMIT ? OFFSET ?',
    limit,
    offset
  );
  return rows;
}

export async function getFeedStats(daysOffset: number = 7): Promise<FeedStats> {
  const db = await getDB();
  const cutoffTime = Date.now() - (daysOffset * 24 * 60 * 60 * 1000);
  
  const rows = await db.getAllAsync<{ status: string; portionSize: number }>(
    'SELECT status, portionSize FROM feeds WHERE timestamp >= ?',
    cutoffTime
  );

  let totalFed = rows.length;
  let successfulFeeds = 0;
  let missedCount = 0;
  let totalPortions = 0;

  for (const row of rows) {
    if (row.status === 'success') {
      successfulFeeds++;
      totalPortions += row.portionSize;
    } else if (row.status === 'missed' || row.status === 'error') {
      missedCount++;
    }
  }

  const successRate = totalFed > 0 ? Math.round((successfulFeeds / totalFed) * 100) : 0;

  return {
    totalFed,
    successRate,
    missedCount,
    totalPortions
  };
}

export async function clearFeedHistory(): Promise<void> {
  const db = await getDB();
  await db.runAsync('DELETE FROM feeds');
}
