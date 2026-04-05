import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useScheduleStore } from '@/stores/useScheduleStore';
import { DeviceConfigCard } from '@/components/schedule/DeviceConfigCard';
import { useNotifications } from '@/hooks/useNotifications';
import { ScheduleItem } from '@/components/schedule/ScheduleItem';
import { ScheduleFormModal } from '@/components/schedule/ScheduleFormModal';
import { Plus } from 'lucide-react-native';

export default function ScheduleScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const { schedules, config, fetchData, toggleSchedule, removeSchedule, updateConfig, addSchedule } = useScheduleStore();
  
  const [isModalVisible, setModalVisible] = useState(false);
  const { hasPermission, scheduleDailyFeed, cancelAll } = useNotifications();

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    async function syncNotifications() {
      if (hasPermission) {
        await cancelAll();
        for (const sched of schedules) {
          if (sched.enabled) {
            const [h, m] = sched.timeHM.split(':').map(Number);
            await scheduleDailyFeed(
              'PetPilot',
              `Scheduled feed time! Dispensing ${sched.portionSize} portion${sched.portionSize > 1 ? 's' : ''}.`,
              h,
              m,
              sched.id,
              sched.portionSize
            );
          }
        }
      }
    }
    syncNotifications();
  }, [schedules, hasPermission, cancelAll, scheduleDailyFeed]);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[Typography.heading1, { color: theme.foreground }]}>Schedule</Text>
        <Button 
          title="" 
          icon={<Plus size={20} color="#FFF" />} 
          style={styles.addButton} 
          onPress={() => setModalVisible(true)}
        />
      </View>

      <FlatList
        data={schedules}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.listHeaderContainer}>
             <DeviceConfigCard 
               config={config} 
               onUpdateConfig={(newConf) => updateConfig(newConf)} 
             />
             <Text style={[Typography.heading3, styles.feedsTitle, { color: theme.foreground }]}>
               Scheduled Feeds
             </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <ScheduleItem 
             schedule={item} 
             index={index}
             onToggle={(id) => toggleSchedule(id)}
             onDelete={(id) => removeSchedule(id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[Typography.body, { color: theme.mutedForeground, textAlign: 'center' }]}>
              No schedules created yet.{'\n'}Tap the + button to add one.
            </Text>
          </View>
        }
      />

      <ScheduleFormModal 
        visible={isModalVisible} 
        onClose={() => setModalVisible(false)}
        onSave={(newSched) => addSchedule(newSched)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: spacing.s6, 
    paddingTop: spacing.s6, 
    paddingBottom: spacing.s4 
  },
  addButton: { width: 44, height: 44, borderRadius: 22, paddingHorizontal: 0 },
  listContent: { paddingHorizontal: spacing.s6, paddingBottom: 120 },
  emptyContainer: { paddingVertical: 48, alignItems: 'center' },
  listHeaderContainer: { marginBottom: spacing.s4 },
  feedsTitle: { marginTop: spacing.s4, marginBottom: spacing.s2 },
});
