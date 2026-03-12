import { create } from 'zustand';
import { getFeedHistory, getFeedStats, FeedRecord, FeedStats } from '@/services/database/feedQueries';

interface HistoryState {
  feedLogs: FeedRecord[];
  stats: FeedStats | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchHistory: (days?: number) => Promise<void>;
  fetchStats: (days?: number) => Promise<void>;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  feedLogs: [],
  stats: null,
  isLoading: false,
  error: null,

  fetchHistory: async (days?: number) => {
    set({ isLoading: true, error: null });
    try {
      const logs = await getFeedHistory(100, 0, days);
      set({ feedLogs: logs, isLoading: false });
    } catch (err) {
      console.error('[HistoryStore] Error fetching feed history:', err);
      set({ error: 'Failed to load feed history', isLoading: false });
    }
  },

  fetchStats: async (days: number = 7) => {
    try {
      const stats = await getFeedStats(days);
      set({ stats });
    } catch (err) {
      console.error('[HistoryStore] Error fetching feed stats:', err);
    }
  }
}));
