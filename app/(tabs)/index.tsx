import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PetStoryBar, Pet } from '@/components/dashboard/PetStoryBar';
import { PetStatusCard } from '@/components/dashboard/PetStatusCard';
import { QuickStatsGrid, QuickStat } from '@/components/dashboard/QuickStatsGrid';
import { spacing } from '@/constants/Layout';
import { Typography } from '@/constants/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

const MOCK_PETS: Pet[] = [
  { id: '1', name: 'Luna', photo: { uri: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200' }, colors: ['#A78BFA', '#D8B4FE'] },
  { id: '2', name: 'Max', photo: { uri: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=200' }, colors: ['#FDB891', '#FDBA74'] },
];

const MOCK_STATS: QuickStat[] = [
  { id: '1', icon: 'water', value: '450ml', label: 'Water Left', colorHex: '#1D4ED8', bgHex: 'rgba(186, 230, 253, 0.2)' },
  { id: '2', icon: 'battery', value: '85%', label: 'Battery', colorHex: '#047857', bgHex: 'rgba(167, 243, 208, 0.3)' },
  { id: '3', icon: 'activity', value: 'Good', label: 'Status', colorHex: '#A78BFA', bgHex: 'rgba(167, 139, 250, 0.1)' },
];

export default function DashboardScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [selectedPet, setSelectedPet] = useState(MOCK_PETS[0]);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.greeting, { color: theme.mutedForeground }]}>Good Morning</Text>
          <Text style={[styles.title, { color: theme.foreground }]}>Dashboard</Text>
        </View>

        <PetStoryBar 
          pets={MOCK_PETS} 
          selectedPetId={selectedPet.id} 
          onSelectPet={(id) => setSelectedPet(MOCK_PETS.find(p => p.id === id) || MOCK_PETS[0])} 
        />

        <View style={styles.section}>
          <PetStatusCard 
            pet={selectedPet} 
            statusText="Fed 2 hours ago" 
            onFeedNow={() => console.log('Feed now')} 
          />
        </View>

        <QuickStatsGrid stats={MOCK_STATS} />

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
  greeting: {
    ...Typography.bodySmall,
  },
  title: {
    ...Typography.heading1,
  },
  section: {
    paddingHorizontal: spacing.s6,
    marginTop: spacing.s4,
  },
  sectionSpacer: {
    height: spacing.s8,
  },
});
