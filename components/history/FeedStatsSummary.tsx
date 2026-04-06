import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { FeedStats } from '@/services/database/feedQueries';

interface FeedStatsSummaryProps {
  stats: FeedStats | null;
}

export const FeedStatsSummary: React.FC<FeedStatsSummaryProps> = ({ stats }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[(colorScheme ?? 'light') as 'light' | 'dark'];

  if (!stats) return null;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.primary + '1A', theme.secondary + '1A']} // 10% opacity
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCard}
      >
        <View style={styles.successRateContainer}>
          <Text style={[Typography.heading1, { color: theme.primary, fontSize: 36, marginBottom: 4 }]}>
            {stats.successRate}%
          </Text>
          <Text style={[Typography.bodySmall, { color: theme.textMuted }]}>
            Success Rate (Last 7 Days)
          </Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={[Typography.heading3, { color: theme.text }]}>{stats.totalFed}</Text>
            <Text style={[Typography.bodySmall, { color: theme.textMuted }]}>Total Feeds</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={[Typography.heading3, { color: theme.text }]}>{stats.totalPortions}g</Text>
            <Text style={[Typography.bodySmall, { color: theme.textMuted }]}>Amount</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={[Typography.heading3, { color: theme.secondary }]}>{stats.missedCount}</Text>
            <Text style={[Typography.bodySmall, { color: theme.textMuted }]}>Missed</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  gradientCard: {
    borderRadius: 24,
    padding: 20,
  },
  successRateContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gridItem: {
    flex: 1,
    alignItems: 'center',
  }
});
