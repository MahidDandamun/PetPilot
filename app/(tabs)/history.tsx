import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Download } from 'lucide-react-native';

import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { FeedStatsSummary } from '@/components/history/FeedStatsSummary';
import { FeedTimeline } from '@/components/history/FeedTimeline';
import { FeedChart, ChartDataPoint } from '@/components/history/FeedChart';
import { exportHistoryToCSV } from '@/utils/csvExport';

export default function HistoryScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[(colorScheme ?? 'light') as 'light' | 'dark'];
  
  const [activeTab, setActiveTab] = useState<'logs' | 'charts'>('logs');
  const [dateRange, setDateRange] = useState<7 | 30 | undefined>(7);
  const [isExporting, setIsExporting] = useState(false);
  
  const { feedLogs, stats, isLoading, error, fetchHistory, fetchStats } = useHistoryStore();

  useEffect(() => {
    // Re-fetch data whenever the date range changes
    fetchHistory(dateRange);
    fetchStats(dateRange ?? 365); // For all time, pass a large number or change fetchStats logic
  }, [dateRange, fetchHistory, fetchStats]);

  const handleExport = async () => {
    setIsExporting(true);
    await exportHistoryToCSV();
    setIsExporting(false);
  };

  // Process data for the chart from feedLogs
  const getChartData = (): ChartDataPoint[] => {
    if (!feedLogs || feedLogs.length === 0) return [];
    
    // Determine how many days to group by (max 30 to fit well)
    const daysToGroup = dateRange || 30; // 30 is good for 'All Time' chart approximation without grouping months
    
    // Group by day (last N days)
    const chartDays = new Array(daysToGroup).fill(0).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return {
        key: `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`,
        dateStr: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        value: 0
      };
    }).reverse();

    feedLogs.forEach(log => {
      if (log.status !== 'success') return;
      const d = new Date(log.timestamp);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const dayData = chartDays.find(d => d.key === key);
      if (dayData) {
        dayData.value += log.portionSize;
      }
    });

    return chartDays.map((d, index) => {
      // If 30 days, we might want to show fewer labels to prevent crowding
      let label = d.dateStr.split(' ')[1] || d.dateStr;
      if (daysToGroup > 7 && index % 3 !== 0 && index !== daysToGroup - 1) {
         label = ''; // hide some labels for 30+ days
      }

      return {
        label,
        value: d.value
      };
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[Typography.heading1, { color: theme.text }]}>Feed History</Text>
            <Text style={[Typography.body, { color: theme.textMuted }]}>
              {activeTab === 'logs' ? 'Your latest feeding logs' : 'Feeding amounts over last 7 days'}
            </Text>
          </View>
          
          <Pressable 
            style={[styles.exportButton, { backgroundColor: theme.primary + '1A' }]}
            onPress={handleExport}
            disabled={isExporting || feedLogs.length === 0}
          >
            {isExporting ? (
              <ActivityIndicator size="small" color={theme.primary} />
            ) : (
              <Download color={theme.primary} size={20} />
            )}
          </Pressable>
        </View>

        {/* Segmented Control */}
        <View style={styles.segmentedControlContainer}>
          <View style={[styles.segmentedControl, { backgroundColor: theme.cardBackground }]}>
            <Pressable 
              style={[
                styles.segment, 
                activeTab === 'logs' ? { backgroundColor: theme.primary } : null
              ]}
              onPress={() => setActiveTab('logs')}
            >
              <Text style={[
                Typography.button, 
                { color: activeTab === 'logs' ? '#fff' : theme.textMuted }
              ]}>Logs</Text>
            </Pressable>
            <Pressable 
              style={[
                styles.segment, 
                activeTab === 'charts' ? { backgroundColor: theme.primary } : null
              ]}
              onPress={() => setActiveTab('charts')}
            >
              <Text style={[
                Typography.button, 
                { color: activeTab === 'charts' ? '#fff' : theme.textMuted }
              ]}>Charts</Text>
            </Pressable>
          </View>
        </View>

        {/* Date Filters */}
        <View style={styles.dateFiltersContainer}>
          {(['7', '30', 'all'] as const).map(range => {
            const label = range === 'all' ? 'All Time' : `${range} Days`;
            const val = range === 'all' ? undefined : parseInt(range);
            const isActive = dateRange === val;
            
            return (
              <Pressable 
                key={range}
                style={[
                  styles.dateFilterPill,
                  isActive ? { backgroundColor: theme.primary + '26' } : { backgroundColor: theme.cardBackground },
                ]}
                onPress={() => setDateRange(val as 7 | 30 | undefined)}
              >
                <Text style={[
                  Typography.bodySmall, 
                  { color: isActive ? theme.primary : theme.textMuted, fontWeight: isActive ? '600' : '400' }
                ]}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Content */}
        {isLoading ? (
          <ActivityIndicator size="large" color={theme.primary} style={styles.loader} />
        ) : error ? (
          <Text style={[Typography.body, { color: theme.error, textAlign: 'center', marginTop: 32 }]}>
            {error}
          </Text>
        ) : (
          <>
            {/* Always show stats summary above the tab content */}
            <FeedStatsSummary stats={stats} />

            {activeTab === 'logs' ? (
              <FeedTimeline feedLogs={feedLogs} />
            ) : (
              <FeedChart data={getChartData()} days={dateRange} />
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120, // space for tab bar
  },
  header: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exportButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentedControlContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: 'center',
  },
  segmentedControl: {
    flexDirection: 'row',
    borderRadius: 9999,
    padding: 4,
    width: 200,
  },
  segment: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9999,
  },
  loader: {
    marginTop: 64,
  },
  dateFiltersContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  dateFilterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
  }
});
