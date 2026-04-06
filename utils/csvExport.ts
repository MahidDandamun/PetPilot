import { documentDirectory, EncodingType, writeAsStringAsync } from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import { getFeedHistory } from '@/services/database/feedQueries';

export async function exportHistoryToCSV(): Promise<boolean> {
  if (Platform.OS === 'web') {
    const { useToastStore } = require('@/stores/useToastStore');
    useToastStore.getState().addToast('Downloading CSV files is disabled in local Web preview. Try on device.', 'info', 5000);
    return false;
  }

  try {
    // 1. Fetch all history
    const logs = await getFeedHistory(1000, 0); // Export up to 1000 latest records
    
    if (logs.length === 0) {
      return false;
    }

    // 2. Format as CSV string
    const header = 'ID,Date,Time,Portion Size (g),Status\n';
    const csvContent = logs.map(log => {
      const dateObj = new Date(log.timestamp);
      const dateStr = dateObj.toLocaleDateString();
      const timeStr = dateObj.toLocaleTimeString();
      return `${log.id},${dateStr},${timeStr},${log.portionSize},${log.status}`;
    }).join('\n');

    const csvData = header + csvContent;

    // 3. Write to temporary file
    const fileUri = `${documentDirectory}petpilot_history_${Date.now()}.csv`;
    await writeAsStringAsync(fileUri, csvData, {
      encoding: EncodingType.UTF8
    });

    // 4. Trigger sharing
    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Export PetPilot Feed History',
        UTI: 'public.comma-separated-values-text'
      });
      return true;
    } else {
      console.warn('[CSV Export] Sharing is not available on this device');
      return false;
    }
  } catch (error) {
    console.error('[CSV Export] Failed to generate CSV', error);
    return false;
  }
}
