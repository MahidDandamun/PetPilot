import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import { BarChart } from 'react-native-gifted-charts';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';

export interface ChartDataPoint {
  value: number;
  label: string;
}

interface FeedChartProps {
  data: ChartDataPoint[];
  days?: 7 | 30 | undefined;
}

export const FeedChart: React.FC<FeedChartProps> = ({ data, days }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[(colorScheme ?? 'light') as 'light' | 'dark'];

  // Calculate dynamic max value for the chart so it scales nicely padding 20%
  const maxValue = data.length > 0 ? Math.max(...data.map(d => d.value)) : 100;
  const yAxisMax = Math.ceil(maxValue * 1.2 / 50) * 50; // round up to nearest 50

  if (data.length === 0) {
    return (
      <View style={[styles.container, styles.emptyContainer]}>
        <Text style={[Typography.body, { color: theme.textMuted }]}>
          No feed data available for chart.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <BarChart
        data={data}
        barWidth={24}
        spacing={16}
        barBorderRadius={4}
        frontColor={theme.primary}
        yAxisThickness={0}
        xAxisThickness={0}
        yAxisTextStyle={{ color: theme.textMuted, fontSize: 10 }}
        xAxisLabelTextStyle={{ color: theme.textMuted, fontSize: 12, textAlign: 'center' }}
        hideRules
        maxValue={yAxisMax}
        initialSpacing={10}
        isAnimated
        animationDuration={800}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingRight: 16, // Extra padding for Y axis labels
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    height: 180,
  }
});
