import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { bleService } from '@/services/ble';
import { CalibrationStep } from '@/services/ble/types';
import { AlertCircle, CheckCircle2, ChevronLeft, Scale } from 'lucide-react-native';

export default function CalibrateScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [step, setStep] = useState<CalibrationStep>('initial');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTare = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const success = await bleService.sendCalibrationCommand('tare');
      if (success) {
        setStep('calibrate');
      } else {
        setError('Failed to Tare. Please ensure the device is connected.');
      }
    } catch {
      setError('An error occurred during Tare.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCalibrate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Hardcode known weight (e.g., 100g) for the calibration step based on ESP32 protocol standard
      const success = await bleService.sendCalibrationCommand('calibrate', 100);
      if (success) {
        setStep('done');
      } else {
        setError('Failed to Calibrate. Please ensure the device is connected.');
      }
    } catch {
      setError('An error occurred during Calibration.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (step) {
      case 'initial':
        return (
          <View style={styles.centerContent}>
            <View style={[styles.iconCircle, { backgroundColor: theme.primary + '20' }]}>
               <Scale size={48} color={theme.primary} />
            </View>
            <Text style={[Typography.heading2, { color: theme.foreground, textAlign: 'center', marginBottom: spacing.s2 }]}>
              Step 1: Empty the Bowl
            </Text>
            <Text style={[Typography.body, { color: theme.mutedForeground, textAlign: 'center', marginBottom: spacing.s8, paddingHorizontal: spacing.s5 }]}>
              Ensure the food bowl is completely empty and clean before continuing to zero out the scale.
            </Text>
            <Button title="Tare Scale (0g)" onPress={handleTare} loading={isLoading} style={styles.fullWidthBtn} />
          </View>
        );
      case 'calibrate':
        return (
          <View style={styles.centerContent}>
            <View style={[styles.iconCircle, { backgroundColor: theme.primary + '20' }]}>
               <Scale size={48} color={theme.primary} />
            </View>
            <Text style={[Typography.heading2, { color: theme.foreground, textAlign: 'center', marginBottom: spacing.s2 }]}>
              Step 2: Add 100g Weight
            </Text>
            <Text style={[Typography.body, { color: theme.mutedForeground, textAlign: 'center', marginBottom: spacing.s8, paddingHorizontal: spacing.s5 }]}>
              Place exactly 100g of weight into the bowl (e.g., a known standard weight) so the system can calibrate properly.
            </Text>
            <Button title="Calibrate (100g)" onPress={handleCalibrate} loading={isLoading} style={styles.fullWidthBtn} />
          </View>
        );
      case 'done':
        return (
          <View style={styles.centerContent}>
            <View style={[styles.iconCircle, { backgroundColor: theme.success + '20' }]}>
               <CheckCircle2 size={48} color={theme.success} />
            </View>
            <Text style={[Typography.heading1, { color: theme.foreground, textAlign: 'center', marginBottom: spacing.s2 }]}>
              Calibration Complete
            </Text>
            <Text style={[Typography.body, { color: theme.mutedForeground, textAlign: 'center', marginBottom: spacing.s8 }]}>
              Your PetPilot scale is now calibrated and ready!
            </Text>
            <Button title="Return to Settings" onPress={() => router.back()} style={styles.fullWidthBtn} />
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={10}>
          <ChevronLeft size={24} color={theme.foreground} />
        </Pressable>
        <Text style={[Typography.heading3, { color: theme.foreground }]}>Calibration Wizard</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        {error && (
          <View style={[styles.errorBox, { backgroundColor: theme.error + '20' }]}>
            <AlertCircle size={20} color={theme.error} />
            <Text style={[Typography.bodySmall, { color: theme.error, flex: 1, marginLeft: 8 }]}>{error}</Text>
          </View>
        )}
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: spacing.s5, 
    paddingVertical: spacing.s4,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)'
  },
  backBtn: { padding: 4 },
  content: { flex: 1, padding: spacing.s6 },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  iconCircle: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.s6 },
  errorBox: { flexDirection: 'row', alignItems: 'center', padding: spacing.s4, borderRadius: spacing.s3, marginBottom: spacing.s6 },
  fullWidthBtn: { width: '100%' },
  headerSpacer: { width: 24 }
});
