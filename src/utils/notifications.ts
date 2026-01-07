import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Dhikr, NotificationSchedule } from '../types';

/**
 * Configure notification handler
 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Request notification permissions
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Failed to get push notification permissions');
    return false;
  }

  return true;
};

/**
 * Schedule a notification for a dhikr
 */
export const scheduleDhikrNotification = async (
  dhikr: Dhikr,
  time: { hour: number; minute: number }
): Promise<string | null> => {
  try {
    const hasPermission = await requestNotificationPermissions();
    if (!hasPermission) {
      return null;
    }

    // Cancel any existing notifications for this dhikr
    await cancelDhikrNotifications(dhikr.id);

    // Schedule new notification
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: dhikr.titleTransliteration,
        body: dhikr.textTransliteration.substring(0, 100) + '...',
        data: { dhikrId: dhikr.id },
        sound: true,
      },
      trigger: {
        hour: time.hour,
        minute: time.minute,
        repeats: true,
      },
    });

    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    return null;
  }
};

/**
 * Schedule all notifications for a dhikr
 */
export const scheduleAllDhikrNotifications = async (
  dhikr: Dhikr
): Promise<NotificationSchedule[]> => {
  if (!dhikr.scheduledTimes || dhikr.scheduledTimes.length === 0) {
    return [];
  }

  const schedules: NotificationSchedule[] = [];

  for (const time of dhikr.scheduledTimes) {
    if (time.enabled) {
      const notificationId = await scheduleDhikrNotification(dhikr, time);
      if (notificationId) {
        schedules.push({
          dhikrId: dhikr.id,
          time,
          notificationId,
        });
      }
    }
  }

  return schedules;
};

/**
 * Cancel all notifications for a dhikr
 */
export const cancelDhikrNotifications = async (dhikrId: string): Promise<void> => {
  try {
    const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
    const dhikrNotifications = scheduledNotifications.filter(
      (notification) => notification.content.data?.dhikrId === dhikrId
    );

    for (const notification of dhikrNotifications) {
      await Notifications.cancelScheduledNotificationAsync(notification.identifier);
    }
  } catch (error) {
    console.error('Error canceling notifications:', error);
  }
};

/**
 * Cancel all notifications
 */
export const cancelAllNotifications = async (): Promise<void> => {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Error canceling all notifications:', error);
  }
};

/**
 * Get all scheduled notifications
 */
export const getScheduledNotifications = async () => {
  try {
    return await Notifications.getAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Error getting scheduled notifications:', error);
    return [];
  }
};
