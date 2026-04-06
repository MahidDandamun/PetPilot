import { useState } from 'react';
import { StyleSheet, ScrollView, Pressable, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Switch } from '@/components/ui/Switch';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { insertFeedRecord, clearFeedHistory } from '@/services/database/feedQueries';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { useToastStore } from '@/stores/useToastStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { router } from 'expo-router';
import {
  PawPrint,
  Bluetooth,
  Scale,
  Bell,
  Moon,
  Info,
  ChevronRight,
  Database,
  Trash2,
  Zap,
} from 'lucide-react-native';

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [loading, setLoading] = useState(false);
  const { fetchHistory, fetchStats } = useHistoryStore();
  const addToast = useToastStore((state) => state.addToast);

  // Notifications toggle (local for now)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Dark mode from theme store
  const { mode: themeMode, setMode: setThemeMode } = useThemeStore();
  const isDarkMode = themeMode === 'dark';

  const handleToggleDarkMode = (value: boolean) => {
    setThemeMode(value ? 'dark' : 'light');
  };

  const handleGenerateMockData = async () => {
    setLoading(true);
    try {
      await clearFeedHistory();
      
      const now = Date.now();
      const mockFeeds = [];
      
      for (let i = 0; i < 14; i++) {
        const feedsToday = Math.floor(Math.random() * 2) + 2;
        for (let j = 0; j < feedsToday; j++) {
          const hoursOffset = (j * 8) + Math.floor(Math.random() * 4);
          const timestamp = now - (i * 24 * 60 * 60 * 1000) - (hoursOffset * 60 * 60 * 1000);
          mockFeeds.push({
            id: `mock_${i}_${j}_${Date.now()}`,
            timestamp,
            portionSize: Math.floor(Math.random() * 3) + 1,
            status: Math.random() > 0.05 ? 'success' : 'missed',
          });
        }
      }

      for (const feed of mockFeeds) {
        await insertFeedRecord(feed as Parameters<typeof insertFeedRecord>[0]);
      }

      await fetchHistory();
      await fetchStats();
      addToast('Mock data successfully generated!', 'success');
    } catch {
      addToast('Failed to generate mock data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleClearData = async () => {
    try {
      await clearFeedHistory();
      await fetchHistory();
      await fetchStats();
      addToast('History cleared', 'info');
    } catch {
      addToast('Failed to clear data', 'error');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header with brand */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <PawPrint size={22} color={theme.primary} />
            <Text style={[styles.brandName, { color: theme.primary }]}>PetPilot</Text>
          </View>
          <Text style={[styles.title, { color: theme.foreground }]}>Settings</Text>
        </View>

        {/* Device Section */}
        <Text style={[styles.sectionLabel, { color: theme.mutedForeground }]}>DEVICE</Text>
        <Card style={[styles.card, { backgroundColor: theme.card }]}>
          <SettingsRow
            icon={<Bluetooth size={20} color={theme.primary} />}
            label="Connect Device"
            sublabel="Pair with PetPilot Feeder"
            theme={theme}
            onPress={() => router.push('/device/connect')}
          />
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <SettingsRow
            icon={<Scale size={20} color={theme.primary} />}
            label="Calibrate Scale"
            sublabel="Zero and calibrate load cell"
            theme={theme}
            onPress={() => router.push('/device/calibrate')}
          />
        </Card>

        {/* Preferences Section */}
        <Text style={[styles.sectionLabel, { color: theme.mutedForeground }]}>PREFERENCES</Text>
        <Card style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBg, { backgroundColor: theme.primary + '18' }]}>
                <Bell size={20} color={theme.primary} />
              </View>
              <View>
                <Text style={[styles.rowLabel, { color: theme.foreground }]}>Notifications</Text>
                <Text style={[styles.rowSublabel, { color: theme.mutedForeground }]}>Feed reminders & alerts</Text>
              </View>
            </View>
            <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconBg, { backgroundColor: theme.primary + '18' }]}>
                <Moon size={20} color={theme.primary} />
              </View>
              <View>
                <Text style={[styles.rowLabel, { color: theme.foreground }]}>Dark Mode</Text>
                <Text style={[styles.rowSublabel, { color: theme.mutedForeground }]}>Toggle dark appearance</Text>
              </View>
            </View>
            <Switch value={isDarkMode} onValueChange={handleToggleDarkMode} />
          </View>
        </Card>

        {/* About Section */}
        <Text style={[styles.sectionLabel, { color: theme.mutedForeground }]}>ABOUT</Text>
        <Card style={[styles.card, { backgroundColor: theme.card }]}>
          <SettingsRow
            icon={<Info size={20} color={theme.primary} />}
            label="About PetPilot"
            sublabel="Version 1.0.0"
            theme={theme}
          />
        </Card>

        {/* Developer Tools Section */}
        <Text style={[styles.sectionLabel, { color: theme.mutedForeground }]}>DEVELOPER</Text>
        <Card style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={styles.devContent}>
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <View style={[styles.iconBg, { backgroundColor: theme.primary + '18' }]}>
                  <Database size={20} color={theme.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowLabel, { color: theme.foreground }]}>Data Management</Text>
                  <Text style={[styles.rowSublabel, { color: theme.mutedForeground }]}>
                    Inject 14 days of test data or reset
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.devButtons}>
              <Button
                title="Inject Mock Feeds"
                variant="primary"
                onPress={handleGenerateMockData}
                loading={loading}
                icon={<Zap size={16} color="#FFF" />}
              />
              <Button
                title="Clear Database"
                variant="outline"
                onPress={handleClearData}
                icon={<Trash2 size={16} color={theme.primary} />}
                style={{ marginTop: 12 }}
              />
            </View>
          </View>
        </Card>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.mutedForeground }]}>PetPilot v1.0.0</Text>
          <Text style={[styles.footerText, { color: theme.mutedForeground }]}>Made with 🐾 by Mahid</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Reusable row component for navigation items
interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  theme: (typeof Colors)['light'];
  onPress?: () => void;
}

function SettingsRow({ icon, label, sublabel, theme, onPress }: SettingsRowProps) {
  return (
    <Pressable style={({ pressed }) => [styles.row, { opacity: pressed ? 0.7 : 1 }]} onPress={onPress} disabled={!onPress}>
      <View style={styles.rowLeft}>
        <View style={[styles.iconBg, { backgroundColor: theme.primary + '18' }]}>{icon}</View>
        <View>
          <Text style={[styles.rowLabel, { color: theme.foreground }]}>{label}</Text>
          {sublabel && <Text style={[styles.rowSublabel, { color: theme.mutedForeground }]}>{sublabel}</Text>}
        </View>
      </View>
      {onPress && <ChevronRight size={18} color={theme.mutedForeground} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 140,
    paddingHorizontal: spacing.s6,
  },
  header: {
    paddingTop: spacing.s6,
    paddingBottom: spacing.s2,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  brandName: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    ...Typography.heading1,
  },
  sectionLabel: {
    ...Typography.bodyTiny,
    fontWeight: '600',
    letterSpacing: 1.2,
    marginTop: spacing.s6,
    marginBottom: spacing.s2,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  iconBg: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    ...Typography.body,
    fontWeight: '600',
    fontSize: 15,
  },
  rowSublabel: {
    ...Typography.bodyTiny,
    marginTop: 1,
  },
  divider: {
    height: 1,
    marginLeft: 68,
  },
  devContent: {
    padding: 16,
  },
  devButtons: {
    marginTop: 16,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.s8,
    gap: 4,
  },
  footerText: {
    ...Typography.bodyTiny,
  },
});
