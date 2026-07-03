import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Text } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme';

export default function RootLayout() {
  const initializeGame = useGameStore((state) => state.initializeGame);

  useEffect(() => {
    void initializeGame();
  }, [initializeGame]);

  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: '#7f8aa5',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '800',
            letterSpacing: 0.4,
          },
          tabBarStyle: {
            backgroundColor: 'rgba(12, 19, 37, 0.98)',
            borderTopColor: 'rgba(244, 182, 74, 0.25)',
            height: 74,
            paddingBottom: 12,
            paddingTop: 8,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 21 }}>🏝️</Text>,
          }}
        />
        <Tabs.Screen
          name="dungeons"
          options={{
            title: 'Dungeons',
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 21 }}>⚔️</Text>,
          }}
        />
        <Tabs.Screen
          name="inventory"
          options={{
            title: 'Inventory',
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 21 }}>🎒</Text>,
          }}
        />
      </Tabs>
    </>
  );
}
