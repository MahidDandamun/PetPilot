import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { radius, shadows, spacing } from '@/constants/Layout';
import { Typography } from '@/constants/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Droplets, Battery, Activity, Cookie, Utensils, Wifi } from 'lucide-react-native';

export interface QuickStat {
  id: string;
  icon: 'water' | 'battery' | 'activity' | 'food' | 'portions' | 'wifi';
  value: string;
  label: string;
  colorHex: string;
  bgHex: string;
}

interface QuickStatsGridProps {
  stats: QuickStat[];
}

export function QuickStatsGrid({ stats }: QuickStatsGridProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const renderIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'water': return <Droplets size={16} color={color} />;
      case 'battery': return <Battery size={16} color={color} />;
      case 'activity': return <Activity size={16} color={color} />;
      case 'food': return <Cookie size={16} color={color} />;
      case 'portions': return <Utensils size={16} color={color} />;
      case 'wifi': return <Wifi size={16} color={color} />;
      default: return <Activity size={16} color={color} />;
    }
  };

  return (
    <View style={styles.container}>
      {stats.map((stat) => (
        <View
          key={stat.id}
          style={[
            styles.statCard,
            { backgroundColor: theme.card },
            shadows.sm,
          ]}
        >
          <View style={[styles.iconContainer, { backgroundColor: stat.bgHex }]}>
            {renderIcon(stat.icon, stat.colorHex)}
          </View>
          <Text style={[styles.value, { color: theme.foreground }]}>
            {stat.value}
          </Text>
          <Text style={[styles.label, { color: theme.mutedForeground }]}>
            {stat.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: spacing.s6,
    gap: spacing.s3,
    marginTop: spacing.s4,
  },
  statCard: {
    flex: 1,
    borderRadius: radius.md,
    padding: spacing.s3,
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.s2,
  },
  value: {
    ...Typography.bodySmall,
    fontWeight: '600',
    marginBottom: 2,
  },
  label: {
    ...Typography.bodyTiny,
  },
});
