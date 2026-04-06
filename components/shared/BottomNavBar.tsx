import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Platform, Modal } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Activity, Calendar, Settings, Plus, Minus } from 'lucide-react-native';
import { shadows } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import Button from '@/components/ui/Button';
import { bleService } from '@/services/ble';
import { insertFeedRecord } from '@/services/database/feedQueries';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { useDeviceStore } from '@/stores/useDeviceStore';
import { useToastStore } from '@/stores/useToastStore';


export function BottomNavBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [isFeedModalVisible, setFeedModalVisible] = useState(false);
  const [isFeeding, setIsFeeding] = useState(false);
  const [portionAmount, setPortionAmount] = useState(1);
  const { fetchHistory } = useHistoryStore();
  const { deviceStatus } = useDeviceStore();
  const addToast = useToastStore((s) => s.addToast);

  const handleQuickFeed = async () => {
    // Check for potential overflow
    if (deviceStatus && deviceStatus.bowlFoodPercent !== undefined && deviceStatus.bowlFoodPercent > 80) {
      addToast('Bowl is still full! Dispensing canceled to prevent overflow.', 'warning', 4000);
      setFeedModalVisible(false);
      return;
    }

    setIsFeeding(true);
    try {
      const success = await bleService.sendFeedCommand(portionAmount);
      if (success) {
        await insertFeedRecord({
          id: `manual_quick_${Date.now()}`,
          timestamp: Date.now(),
          portionSize: portionAmount,
          status: 'success'
        });
        await fetchHistory();
        addToast('Quick feed successful!', 'success');
        setFeedModalVisible(false);
      } else {
        addToast('Feeder did not respond.', 'error');
      }
    } catch {
      addToast('Failed to connect to feeder.', 'error');
    } finally {
      setIsFeeding(false);
    }
  };

  const getIcon = (routeName: string, isFocused: boolean, color: string) => {
    const size = 20;
    switch (routeName) {
      case 'index':
        return <Home size={size} color={color} />;
      case 'activity':
        return <Activity size={size} color={color} />;
      case 'schedule':
        return <Calendar size={size} color={color} />;
      case 'settings':
        return <Settings size={size} color={color} />;
      default:
        return <Home size={size} color={color} />;
    }
  };

  const getLabel = (routeName: string) => {
    switch (routeName) {
      case 'index': return 'Home';
      case 'activity': return 'History';
      case 'schedule': return 'Schedule';
      case 'settings': return 'Settings';
      default: return routeName;
    }
  };

  return (
    <>
      <View style={styles.outerContainer}>
        <View style={[styles.container, { backgroundColor: theme.card }, shadows.lg]}>
          {state.routes.map((route, index) => {
            if (route.name === '+not-found') return null;
            
            const isFocused = state.index === index;
            const color = isFocused ? theme.primary : theme.mutedForeground;

            return (
              <Pressable
                key={route.key}
                onPress={() => navigation.navigate(route.name)}
                style={[styles.tabButton, isFocused && { backgroundColor: theme.muted }]}
              >
                {getIcon(route.name, isFocused, color)}
                <Text style={[styles.label, { color }]}>{getLabel(route.name)}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Absolutely positioned FAB */}
        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <View style={styles.fabWrapper}>
            <Pressable
              style={({ pressed }) => [
                styles.fab,
                shadows.xl,
                { borderColor: theme.background },
                pressed && { transform: [{ scale: 0.95 }, { translateY: -20 }] },
              ]}
              onPress={() => {
                // Open Feed Now or navigate
                setFeedModalVisible(true);
              }}
            >
              <LinearGradient
                colors={[theme.primary, '#9333EA']}
                style={styles.fabGradient}
              >
                <Plus size={28} color="#FFF" />
              </LinearGradient>
            </Pressable>
          </View>
        </View>

      </View>

      <Modal
        visible={isFeedModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFeedModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.foreground }]}>Quick Feed</Text>
            <Text style={[styles.modalText, { color: theme.mutedForeground }]}>
              Customize portion size and dispense food right now?
            </Text>
            
            <View style={styles.portionControl}>
              <Pressable 
                onPress={() => setPortionAmount(Math.max(1, portionAmount - 1))}
                style={[styles.portionBtn, { backgroundColor: theme.muted }]}
              >
                <Minus size={20} color={theme.foreground} />
              </Pressable>
              <Text style={[styles.portionValue, { color: theme.foreground }]}>{portionAmount}</Text>
              <Pressable 
                onPress={() => setPortionAmount(Math.min(5, portionAmount + 1))}
                style={[styles.portionBtn, { backgroundColor: theme.muted }]}
              >
                <Plus size={20} color={theme.foreground} />
              </Pressable>
            </View>

            <View style={styles.modalActions}>
              <Button 
                title="Cancel" 
                variant="outline" 
                onPress={() => setFeedModalVisible(false)} 
                style={styles.modalButton}
              />
              <Button 
                title="Feed Now" 
                variant="primary" 
                onPress={handleQuickFeed} 
                loading={isFeeding}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 32 : 16,
    left: 24,
    right: 24,
    alignItems: 'center',
    zIndex: 50,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 32,
    width: '100%',
    maxWidth: 382,
    gap: 8,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flex: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
  },
  fabWrapper: {
    position: 'absolute',
    top: -24,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    transform: [{ translateY: 0 }],
  },
  fabGradient: {
    flex: 1,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    padding: 24,
    gap: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalText: {
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    paddingHorizontal: 12,
  },
  portionControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginVertical: 12,
  },
  portionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  portionValue: {
    fontSize: 24,
    fontWeight: 'bold',
    width: 30,
    textAlign: 'center',
  },
});
