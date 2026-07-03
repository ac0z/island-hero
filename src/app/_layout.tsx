import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Text } from 'react-native';
import { useGameStore } from '../store/gameStore';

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
          tabBarActiveTintColor: '#f0b84b',
          tabBarInactiveTintColor: '#7f8aa5',
          tabBarStyle: {
            backgroundColor: '#111522',
            borderTopColor: '#2f3548',
            height: 68,
            paddingBottom: 10,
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
