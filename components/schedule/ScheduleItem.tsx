import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Switch } from '@/components/ui/Switch';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { ScheduleRecord } from '@/types/schedule';
import { Utensils, Trash2 } from 'lucide-react-native';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';

interface ScheduleItemProps {
  schedule: ScheduleRecord;
  onToggle: (id: string, value: boolean) => void;
  onDelete: (id: string) => void;
  index: number;
}

export const ScheduleItem: React.FC<ScheduleItemProps> = ({ schedule, onToggle, onDelete, index }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  // Helper function to format 24h to 12h
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    let h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12; // Modulo to get 1-12 (not 0)
    return `${h}:${minutes} ${ampm}`;
  };

  return (
    <Animated.View entering={FadeInUp.delay(index * 100)} exiting={FadeOutDown}>
      <Card style={[styles.card, { backgroundColor: theme.card }]}>
        <View style={styles.timeSection}>
           <Text style={[Typography.heading1, { color: theme.foreground, opacity: schedule.enabled ? 1 : 0.5 }]}>
              {formatTime(schedule.timeHM)}
           </Text>
           <Switch value={schedule.enabled} onValueChange={(v) => onToggle(schedule.id, v)} />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.mutedForeground + '20' }]} />

        <View style={styles.bottomRow}>
           <View style={styles.badgeRow}>
              <View style={[styles.badge, { backgroundColor: theme.primary + '20' }]}>
                 <Utensils size={14} color={theme.primary} />
                 <Text style={[Typography.bodySmall, { color: theme.primary, marginLeft: 6, fontWeight: '600' }]}>
                   {schedule.portionSize} unit{schedule.portionSize > 1 ? 's' : ''}
                 </Text>
              </View>
           </View>

           <Pressable 
              onPress={() => onDelete(schedule.id)} 
              hitSlop={15} 
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              accessibilityRole="button"
              accessibilityLabel={`Delete schedule for ${formatTime(schedule.timeHM)}`}
              accessibilityHint="Double tap to remove this schedule completely"
            >
              <View style={[styles.deleteButton, { backgroundColor: theme.error + '20' }]}>
                 <Trash2 size={16} color={theme.error} />
              </View>
           </Pressable>
        </View>
      </Card>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: { padding: spacing.s5, marginBottom: spacing.s4 },
  timeSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, width: '100%', marginVertical: spacing.s4 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badgeRow: { flexDirection: 'row', gap: spacing.s2 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  deleteButton: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }
});
