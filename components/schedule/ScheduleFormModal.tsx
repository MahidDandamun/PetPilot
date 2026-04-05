import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, TextInput } from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import Button from '@/components/ui/Button';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { ScheduleRecord } from '@/types/schedule';
import * as Haptics from 'expo-haptics';

interface ScheduleFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (schedule: ScheduleRecord) => void;
  initialData?: ScheduleRecord;
}

export const ScheduleFormModal: React.FC<ScheduleFormModalProps> = ({ visible, onClose, onSave, initialData }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [hours, setHours] = useState('08');
  const [minutes, setMinutes] = useState('00');
  const [portions, setPortions] = useState('1');

  useEffect(() => {
    if (initialData) {
      const [h, m] = initialData.timeHM.split(':');
      setHours(h);
      setMinutes(m);
      setPortions(initialData.portionSize.toString());
    } else {
      setHours('08');
      setMinutes('00');
      setPortions('1');
    }
  }, [initialData, visible]);

  const handleSave = () => {
    // Basic validation
    let h = parseInt(hours) || 0;
    let m = parseInt(minutes) || 0;
    
    // Clamp to valid 24h formats
    if (h > 23) h = 23;
    if (h < 0) h = 0;
    if (m > 59) m = 59;
    if (m < 0) m = 0;

    let p = parseInt(portions) || 1;
    if (p < 1) p = 1;
    if (p > 50) p = 50;

    const timeHM = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;

    const newSchedule: ScheduleRecord = {
      id: initialData?.id || Date.now().toString(),
      timeHM,
      portionSize: p,
      enabled: initialData ? initialData.enabled : true,
    };

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onSave(newSchedule);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={[styles.modalCard, { backgroundColor: theme.cardBackground }]}>
          <Text style={[Typography.heading2, { color: theme.foreground, marginBottom: spacing.s6 }]}>
            {initialData ? 'Edit Schedule' : 'New Schedule'}
          </Text>

          <Text style={[Typography.bodySmall, { color: theme.mutedForeground, marginBottom: spacing.s2 }]}>Time (24h)</Text>
          <View style={styles.timeRow}>
            <TextInput
              style={[styles.input, { color: theme.foreground, borderColor: theme.border }]}
              value={hours}
              onChangeText={setHours}
              keyboardType="number-pad"
              maxLength={2}
              accessibilityLabel="Hours"
              accessibilityHint="Enter hours in 24-hour format"
            />
            <Text style={[Typography.heading1, { color: theme.foreground, marginHorizontal: 8 }]}>:</Text>
            <TextInput
              style={[styles.input, { color: theme.foreground, borderColor: theme.border }]}
              value={minutes}
              onChangeText={setMinutes}
              keyboardType="number-pad"
              maxLength={2}
              accessibilityLabel="Minutes"
              accessibilityHint="Enter minutes"
            />
          </View>

          <Text style={[Typography.bodySmall, { color: theme.mutedForeground, marginTop: spacing.s4, marginBottom: spacing.s2 }]}>Portions (1-50)</Text>
          <TextInput
            style={[styles.inputFull, { color: theme.foreground, borderColor: theme.border }]}
            value={portions}
            onChangeText={setPortions}
            keyboardType="number-pad"
            maxLength={2}
            accessibilityLabel="Portions"
            accessibilityHint="Enter the number of portions to dispense, between 1 and 50"
          />

          <View style={styles.buttonRow}>
            <Pressable style={styles.cancelBtn} onPress={onClose} accessibilityLabel="Cancel" accessibilityRole="button">
              <Text style={[Typography.button, { color: theme.mutedForeground }]}>Cancel</Text>
            </Pressable>
            <Button title="Save" onPress={handleSave} style={styles.saveBtn} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalCard: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: spacing.s6, paddingBottom: 48 },
  timeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 32,
    fontWeight: '600',
    textAlign: 'center',
    width: 80,
    height: 72,
  },
  inputFull: {
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '600',
    paddingHorizontal: 16,
    height: 56,
  },
  buttonRow: { flexDirection: 'row', marginTop: spacing.s8, gap: 16, alignItems: 'center' },
  cancelBtn: { paddingVertical: 12, paddingHorizontal: 24 },
  saveBtn: { flex: 1 }
});
