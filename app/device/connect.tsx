import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { Wifi, Check, AlertCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { useBLE } from '@/hooks/useBLE';
import { useDeviceStore } from '@/stores/useDeviceStore';
import { PetPilotDevice } from '@/services/ble/types';

export default function ConnectScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  
  const { startScan, stopScan, connectToDevice, connectionStatus } = useBLE();
  const { availableDevices, error } = useDeviceStore();

  const [step, setStep] = useState(0); // 0: scanning, 1: found/selecting, 2: connected

  const scale1 = useSharedValue(1);
  const opacity1 = useSharedValue(0.3);
  const scale2 = useSharedValue(1);
  const opacity2 = useSharedValue(0.15);
  const scale3 = useSharedValue(1);
  const opacity3 = useSharedValue(0.2);

  useEffect(() => {
    // Start radar animation
    const config = { duration: 3000, easing: Easing.bezier(0.4, 0, 0.6, 1) };
    scale1.value = withRepeat(withTiming(1.5, config), -1, false);
    opacity1.value = withRepeat(withTiming(0, config), -1, false);
    setTimeout(() => {
      scale2.value = withRepeat(withTiming(1.5, config), -1, false);
      opacity2.value = withRepeat(withTiming(0, config), -1, false);
    }, 500);
    setTimeout(() => {
      scale3.value = withRepeat(withTiming(1.5, config), -1, false);
      opacity3.value = withRepeat(withTiming(0, config), -1, false);
    }, 1000);

    // Start BLE scan on mount
    startScan();

    return () => {
      stopScan();
    };
  }, [opacity1, opacity2, opacity3, scale1, scale2, scale3, startScan, stopScan]);

  useEffect(() => {
    if (availableDevices.length > 0 && step === 0) {
      setStep(1); // Move to selection step once devices are found
    }
  }, [availableDevices, step]);

  useEffect(() => {
    if (connectionStatus === 'connected') {
      setStep(2);
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 2000);
    }
  }, [connectionStatus]);

  const handleConnect = async (device: PetPilotDevice) => {
    await connectToDevice(device);
  };

  const aStyle1 = useAnimatedStyle(() => ({ transform: [{ scale: scale1.value }], opacity: opacity1.value }));
  const aStyle2 = useAnimatedStyle(() => ({ transform: [{ scale: scale2.value }], opacity: opacity2.value }));
  const aStyle3 = useAnimatedStyle(() => ({ transform: [{ scale: scale3.value }], opacity: opacity3.value }));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[Typography.heading2, { color: theme.foreground }]}>Connect Device</Text>
      </View>
      
      <View style={styles.content}>
        {step < 2 ? (
          <View style={[styles.animationContainer, step === 1 && { transform: [{ scale: 0.7 }], marginBottom: 0 }]}>
            <Animated.View style={[styles.ring, { width: 192, height: 192, backgroundColor: theme.primary }, aStyle1]} />
            <Animated.View style={[styles.ring, { width: 160, height: 160, backgroundColor: theme.primary }, aStyle2]} />
            <Animated.View style={[styles.ring, { width: 128, height: 128, backgroundColor: theme.primary }, aStyle3]} />
            <View style={[styles.centerIcon, { backgroundColor: theme.primary }]}>
              <Wifi size={48} color="#FFF" />
            </View>
          </View>
        ) : (
           <View style={[styles.successCircle, { backgroundColor: 'rgba(167, 243, 208, 0.3)' }]}>
             <Check size={64} color={theme.accentGreen} />
           </View>
        )}

        {error && (
          <View style={[styles.errorBox, { backgroundColor: 'rgba(252, 165, 165, 0.2)' }]}>
            <AlertCircle size={20} color={theme.accentRed} />
            <Text style={[Typography.bodySmall, { color: theme.accentRed, flex: 1, marginLeft: 8 }]}>{error}</Text>
          </View>
        )}

        {step === 0 && (
          <Text style={[Typography.heading3, { color: theme.foreground, textAlign: 'center', marginTop: spacing.s8 }]}>
            Scanning for devices...
          </Text>
        )}
        
        {step === 1 && (
          <View style={styles.deviceListContainer}>
            <Text style={[Typography.heading3, { color: theme.foreground, marginBottom: spacing.s4 }]}>
              Found Devices
            </Text>
            <ScrollView style={styles.deviceListScroll}>
              {availableDevices.map((device) => (
                <Card key={device.id} size="md" style={styles.deviceCard}>
                  <View style={styles.deviceRow}>
                    <View style={[styles.deviceIcon, { backgroundColor: theme.primary }]}>
                        <Wifi size={24} color="#FFF" />
                    </View>
                    <View style={styles.deviceInfo}>
                      <Text style={[Typography.body, { color: theme.foreground, fontWeight: '600' }]}>
                        {device.name || 'Unknown Device'}
                      </Text>
                      <Text style={[Typography.bodyTiny, { color: theme.mutedForeground }]}>
                        Signal: {device.rssi ? `${device.rssi} dBm` : 'Unknown'}
                      </Text>
                    </View>
                    <Button 
                      title="Connect" 
                      variant="connect" 
                      style={styles.connectBtn}
                      textStyle={{ fontSize: 14 }}
                      onPress={() => handleConnect(device)}
                      loading={connectionStatus === 'connecting'} 
                    />
                  </View>
                </Card>
              ))}
            </ScrollView>
          </View>
        )}

        {step === 2 && (
          <View style={styles.connectedContainer}>
             <Text style={[Typography.heading1, { color: theme.foreground }]}>Connected!</Text>
             <Text style={[Typography.body, { color: theme.mutedForeground }]}>Your feeder is ready to use.</Text>
          </View>
        )}

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: spacing.s6 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.s6, paddingBottom: 80 },
  animationContainer: { width: 256, height: 256, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.s12 },
  ring: { position: 'absolute', borderRadius: 9999 },
  centerIcon: { width: 128, height: 128, borderRadius: 64, alignItems: 'center', justifyContent: 'center', zIndex: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 10 },
  successCircle: { width: 128, height: 128, borderRadius: 64, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.s6 },
  errorBox: { flexDirection: 'row', alignItems: 'center', padding: spacing.s4, borderRadius: spacing.s4, marginBottom: spacing.s6, width: '100%' },
  deviceListContainer: { flex: 1, width: '100%', alignItems: 'center' },
  deviceCard: { width: '100%', maxWidth: 384, marginBottom: spacing.s4, padding: spacing.s4 },
  deviceRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  deviceIcon: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  deviceInfo: { flex: 1 },
  connectBtn: { height: 40, paddingHorizontal: 16 },
  deviceListScroll: { width: '100%' },
  connectedContainer: { alignItems: 'center', gap: 16 }
});
