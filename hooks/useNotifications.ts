import { useEffect, useState, useCallback } from 'react';
import { NotificationService } from '@/services/notifications/NotificationService';
import { useToastStore } from '@/stores/useToastStore';

export function useNotifications() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const addToast = useToastStore((state) => state.addToast);

  useEffect(() => {
    async function setupPermissions() {
      try {
        const granted = await NotificationService.requestPermissionsAsync();
        setHasPermission(granted);
      } catch (error) {
        setHasPermission(false);
      }
    }
    setupPermissions();
  }, []);

  const scheduleDailyFeed = useCallback(async (title: string, body: string, hour: number, minute: number, scheduleId: string, amount: number) => {
    if (hasPermission === false) {
      addToast('Notification permission not granted', 'warning');
      return;
    }
    try {
      await NotificationService.scheduleDailyFeedNotificationAsync(title, body, hour, minute, scheduleId, amount);
    } catch (e) {
      addToast('Failed to schedule notification', 'error');
      console.error(e);
    }
  }, [hasPermission, addToast]);

  const cancelAll = useCallback(async () => {
    try {
      await NotificationService.cancelAllScheduledNotificationsAsync();
    } catch (e) {
      console.error(e);
    }
  }, []);

  return { hasPermission, scheduleDailyFeed, cancelAll };
}
