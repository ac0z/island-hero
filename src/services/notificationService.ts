import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Dungeon } from '../types/game';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function scheduleAdventureCompletionNotification(dungeon: Dungeon, completionTime: number): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }

  const settings = await Notifications.getPermissionsAsync();
  let finalStatus = settings.status;

  if (finalStatus !== 'granted') {
    const requested = await Notifications.requestPermissionsAsync();
    finalStatus = requested.status;
  }

  if (finalStatus !== 'granted') {
    return;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('adventures', {
      name: 'Adventures',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Adventure Complete!',
      body: `Tiny Knight returned from ${dungeon.name}. Claim your rewards.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: new Date(completionTime),
      channelId: Platform.OS === 'android' ? 'adventures' : undefined,
    },
  });
}

export async function cancelAdventureNotifications(): Promise<void> {
  if (Platform.OS !== 'web') {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }
}
