import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Switch } from '@/components/ui/Switch';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { DeviceConfig } from '@/types/schedule';
import { Settings } from 'lucide-react-native';

interface DeviceConfigCardProps {
  config: DeviceConfig;
  onUpdateConfig: (newConfig: DeviceConfig) => void;
}

export const DeviceConfigCard: React.FC<DeviceConfigCardProps> = ({ config, onUpdateConfig }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const handleToggleAutoFeeder = (value: boolean) => {
     onUpdateConfig({ ...config, autoFeederEnabled: value });
  };

  return (
    <Card style={[styles.card, { backgroundColor: theme.card }]}>
      <View style={styles.header}>
        <View style={styles.headerTitle}>
           <Settings color={theme.primary} size={20} />
           <Text style={[Typography.heading3, { color: theme.foreground, marginLeft: 8 }]}>Global Config</Text>
        </View>
        <Text style={[Typography.bodyTiny, { color: theme.mutedForeground }]}>Save immediately</Text>
      </View>
      
      <View style={styles.row}>
         <View style={styles.flex1}>
            <Text style={[Typography.body, { color: theme.foreground, fontWeight: '600' }]}>Enable Auto-Feeder</Text>
            <Text style={[Typography.bodyTiny, { color: theme.mutedForeground }]}>Pause all scheduled jobs</Text>
         </View>
         <Switch value={config.autoFeederEnabled} onValueChange={handleToggleAutoFeeder} />
      </View>

      <View style={[styles.row, styles.dividerTop, { borderTopColor: theme.mutedForeground + '30' }]}>
         <View style={styles.flex1}>
            <Text style={[Typography.body, { color: theme.foreground, fontWeight: '600' }]}>Daily Limit</Text>
            <Text style={[Typography.bodyTiny, { color: theme.mutedForeground }]}>Max portions to dispense</Text>
         </View>
         <View style={styles.limitContainer}>
            <Text style={[Typography.heading2, { color: theme.foreground }]}>{config.dailyLimitPortions}</Text>
            <Text style={[Typography.bodyTiny, { color: theme.mutedForeground, marginTop: 4 }]}> units</Text>
         </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { padding: spacing.s4, marginBottom: spacing.s4 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.s4,
  },
  headerTitle: { flexDirection: 'row', alignItems: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.s2 },
  limitContainer: { flexDirection: 'row', alignItems: 'baseline' },
  flex1: { flex: 1 },
  dividerTop: { borderTopWidth: 1, paddingTop: spacing.s4 }
});
