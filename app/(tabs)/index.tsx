import React, { useState, useEffect, useMemo } from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PetStoryBar, Pet } from '@/components/dashboard/PetStoryBar';
import { PetStatusCard } from '@/components/dashboard/PetStatusCard';
import { QuickStatsGrid, QuickStat } from '@/components/dashboard/QuickStatsGrid';
import { spacing } from '@/constants/Layout';
import { Typography } from '@/constants/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { useDeviceStore } from '@/stores/useDeviceStore';
import { useToastStore } from '@/stores/useToastStore';
import { bleService } from '@/services/ble';
import { insertFeedRecord } from '@/services/database/feedQueries';
import { IS_DEMO_MODE } from '@/constants/AppConfig';

import { PawPrint, Zap } from 'lucide-react-native';


const MOCK_PETS: Pet[] = [
  { id: '1', name: 'Luna', photo: { uri: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200' }, colors: ['#A78BFA', '#D8B4FE'] },
  { id: '2', name: 'Max', photo: { uri: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=200' }, colors: ['#FDB891', '#FDBA74'] },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

export default function DashboardScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [selectedPet, setSelectedPet] = useState(MOCK_PETS[0]);

  const { feedLogs, fetchHistory } = useHistoryStore();
  const { deviceStatus } = useDeviceStore();
  const [isFeeding, setIsFeeding] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const handleFeedNow = async () => {
    setIsFeeding(true);
    try {
      // 1. Send command via BLE (Mock or Real depends on service)
      const success = await bleService.sendFeedCommand(1);
      
      if (success) {
        // 2. Insert DB record
        await insertFeedRecord({
          id: `manual_${Date.now()}`,
          timestamp: Date.now(),
          portionSize: 1,
          status: 'success'
        });
        
        // 3. Refresh Dashboard & Toast
        await fetchHistory();
        addToast('Successfully fed 1 portion!', 'success');
      } else {
        addToast('Feeder did not respond. Check connection.', 'error');
      }
    } catch {
      addToast('Failed to connect to feeder.', 'error');
    } finally {
      setIsFeeding(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const stats = useMemo<QuickStat[]>(() => {
    // Computations for today's feeds
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayLogs = feedLogs.filter(
      (log) => log.timestamp >= startOfToday.getTime() && log.status === 'success'
    );
    const todayFeedsCount = todayLogs.length;

    // Average portion size (all time if today is empty, otherwise today)
    const avgSource = todayFeedsCount > 0 ? todayLogs : feedLogs.filter(log => log.status === 'success');
    const totalPortions = avgSource.reduce((sum, log) => sum + log.portionSize, 0);
    const avgPortion = avgSource.length > 0 ? Math.round(totalPortions / avgSource.length) : 0;

    return [
      {
        id: 'feeds-today',
        icon: 'activity',
        value: `${todayFeedsCount}`,
        label: "Today's Feeds",
        colorHex: '#3B82F6', // Blue
        bgHex: 'rgba(59, 130, 246, 0.15)',
      },
      {
        id: 'avg-portion',
        icon: 'portions',
        value: `${avgPortion}g`,
        label: 'Avg Portion',
        colorHex: '#F59E0B', // Amber
        bgHex: 'rgba(245, 158, 11, 0.15)',
      },
      {
        id: 'food-level',
        icon: 'food',
        value: deviceStatus?.foodLevelPercent !== undefined ? `${deviceStatus.foodLevelPercent}%` : '--',
        label: 'Food Level',
        colorHex: '#10B981', // Emerald
        bgHex: 'rgba(16, 185, 129, 0.15)',
      },
      {
        id: 'battery-level',
        icon: 'battery',
        value: deviceStatus?.batteryLevel !== undefined ? `${deviceStatus.batteryLevel}%` : '--',
        label: 'Battery',
        colorHex: '#8B5CF6', // Violet
        bgHex: 'rgba(139, 92, 246, 0.15)',
      },
    ];
  }, [feedLogs, deviceStatus]);

  // Derived status text for pet card
  const lastFeed = feedLogs.find(log => log.status === 'success');
  let statusText = 'No feeds yet';
  if (lastFeed) {
    const hoursAgo = Math.floor((Date.now() - lastFeed.timestamp) / (1000 * 60 * 60));
    if (hoursAgo === 0) {
      statusText = 'Fed recently';
    } else {
      statusText = `Fed ${hoursAgo} hour${hoursAgo > 1 ? 's' : ''} ago`;
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <PawPrint size={24} color={theme.primary} />
              <Text style={[styles.brandName, { color: theme.primary }]}>PetPilot</Text>
            </View>
            
            {IS_DEMO_MODE && (
              <View style={[styles.demoBadge, { backgroundColor: theme.primary + '15', borderColor: theme.primary + '30' }]}>
                <Zap size={10} color={theme.primary} fill={theme.primary} />
                <Text style={[styles.demoText, { color: theme.primary }]}>DEMO</Text>
              </View>
            )}
          </View>
          <Text style={[styles.greeting, { color: theme.mutedForeground }]}>{getGreeting()}</Text>

        </View>

        <PetStoryBar 
          pets={MOCK_PETS} 
          selectedPetId={selectedPet.id} 
          onSelectPet={(id) => setSelectedPet(MOCK_PETS.find(p => p.id === id) || MOCK_PETS[0])} 
        />

        <View style={styles.section}>
          <PetStatusCard 
            pet={selectedPet} 
            statusText={statusText} 
            onFeedNow={handleFeedNow}
            loading={isFeeding} 
          />
        </View>

        <QuickStatsGrid stats={stats} />

        <View style={styles.sectionSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 128, // space for nav bar
  },
  header: {
    paddingHorizontal: spacing.s6,
    paddingTop: spacing.s6,
    paddingBottom: spacing.s2,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  brandName: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  demoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 99,
    borderWidth: 1,
  },
  demoText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  greeting: {
    ...Typography.bodySmall,
  },
  section: {
    paddingHorizontal: spacing.s6,
    marginTop: spacing.s4,
  },
  sectionSpacer: {
    height: spacing.s8,
  },
});
