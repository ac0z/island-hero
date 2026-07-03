import { Link } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { PixelAdventureScene } from '../components/PixelAdventureScene';
import { ProgressBar } from '../components/ProgressBar';
import { RewardModal } from '../components/RewardModal';
import { StatRow } from '../components/StatRow';
import { getDungeonById } from '../data/dungeons';
import { getItemById } from '../data/items';
import { useGameStore } from '../store/gameStore';
import { formatTime } from '../utils/formatTime';

export default function HomeScreen() {
  const [tick, setTick] = useState(0);
  const heroFloat = useRef(new Animated.Value(0)).current;
  const readyPulse = useRef(new Animated.Value(0)).current;
  const hero = useGameStore((state) => state.hero);
  const activeAdventure = useGameStore((state) => state.activeAdventure);
  const lastReward = useGameStore((state) => state.lastReward);
  const currentEvent = useGameStore((state) => state.currentEvent);
  const isInitialized = useGameStore((state) => state.isInitialized);
  const getHeroStats = useGameStore((state) => state.getHeroStats);
  const getAdventureProgress = useGameStore((state) => state.getAdventureProgress);
  const updateAdventureStatus = useGameStore((state) => state.updateAdventureStatus);
  const claimRewards = useGameStore((state) => state.claimRewards);
  const clearLastReward = useGameStore((state) => state.clearLastReward);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTick((value) => value + 1);
      void updateAdventureStatus();
    }, 1000);

    return () => clearInterval(intervalId);
  }, [updateAdventureStatus]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(heroFloat, {
          toValue: 1,
          duration: 1450,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(heroFloat, {
          toValue: 0,
          duration: 1450,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [heroFloat]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(readyPulse, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(readyPulse, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [readyPulse]);

  if (!isInitialized) {
    return <ScreenShell><Text style={styles.loading}>Loading Island Hero...</Text></ScreenShell>;
  }

  const stats = getHeroStats();
  const weapon = hero.equippedWeaponId ? getItemById(hero.equippedWeaponId) : undefined;
  const armor = hero.equippedArmorId ? getItemById(hero.equippedArmorId) : undefined;
  const progress = getAdventureProgress();
  const dungeon = activeAdventure ? getDungeonById(activeAdventure.dungeonId) : undefined;
  const xpProgress = hero.xp / stats.xpToNextLevel;
  const adventureReady = Boolean(activeAdventure && (activeAdventure.status === 'completed' || progress?.isComplete));
  const heroTranslateY = heroFloat.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -7],
  });
  const heroRotate = heroFloat.interpolate({
    inputRange: [0, 1],
    outputRange: ['-2deg', '2deg'],
  });
  const readyScale = readyPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.045],
  });
  void tick;

  return (
    <ScreenShell>
      <RewardModal reward={lastReward} onContinue={() => void clearLastReward()} />
      <Text style={styles.title}>Island Hero</Text>
      <Text style={styles.subtitle}>A tiny knight, real-world adventures.</Text>

      <View style={styles.liveIsland}>
        <View style={[styles.liveDot, adventureReady && styles.liveDotReady]} />
        <Text style={styles.liveIslandText} numberOfLines={1}>
          {adventureReady
            ? 'Rewards ready to claim'
            : activeAdventure
              ? `${dungeon?.icon ?? '⚔️'} ${formatTime(progress?.remainingSeconds ?? 0)} left`
              : 'Tiny Knight is idle'}
        </Text>
      </View>

      <Card style={styles.heroCard}>
        <Animated.Text style={[styles.heroIcon, { transform: [{ translateY: heroTranslateY }, { rotate: heroRotate }] }]}>🛡️</Animated.Text>
        <View style={styles.heroText}>
          <Text style={styles.heroName}>{hero.name}</Text>
          <Text style={styles.heroLevel}>Level {hero.level} · {hero.xp}/{stats.xpToNextLevel} XP</Text>
          <ProgressBar progress={xpProgress} />
        </View>
      </Card>

      <Card style={styles.dashboardCard}>
        <View style={styles.dashboardHeader}>
          <View>
            <Text style={styles.sectionTitle}>Live Dashboard</Text>
            <Text style={styles.dashboardSubtitle}>What Tiny Knight is doing right now</Text>
          </View>
          <Text style={styles.dashboardBadge}>{currentEvent?.emoji ?? '💤'}</Text>
        </View>
        <PixelAdventureScene event={currentEvent} dungeonIcon={dungeon?.icon} active={Boolean(activeAdventure)} ready={adventureReady} />
      </Card>

      <Card>
        <StatRow label="Gold" value={`🪙 ${hero.gold}`} />
        <StatRow label="HP" value={stats.hp} />
        <StatRow label="Attack" value={stats.attack} />
        <StatRow label="Defense" value={stats.defense} />
        <StatRow label="Power" value={stats.power} />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Equipment</Text>
        <StatRow label="Weapon" value={weapon?.name ?? 'None'} />
        <StatRow label="Armor" value={armor?.name ?? 'None'} />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Adventure</Text>
        {!activeAdventure ? (
          <>
            <Text style={styles.bodyText}>Tiny Knight is resting by the shore.</Text>
            <Link href="/dungeons" asChild>
              <Pressable style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
                <Text style={styles.primaryButtonText}>Choose Adventure</Text>
              </Pressable>
            </Link>
          </>
        ) : adventureReady ? (
          <>
            <Animated.View style={[styles.readyPanel, { transform: [{ scale: readyScale }] }]}>
              <Text style={styles.readyIcon}>✨</Text>
              <Text style={styles.readyText}>{dungeon?.name} is complete. Rewards are waiting.</Text>
            </Animated.View>
            <Pressable onPress={() => void claimRewards()} style={({ pressed }) => [styles.primaryButton, styles.claimButton, pressed && styles.buttonPressed]}>
              <Text style={styles.primaryButtonText}>Claim Rewards</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.bodyText}>{dungeon?.icon} {dungeon?.name}</Text>
            <Text style={styles.largeNumber}>{Math.round((progress?.progress ?? 0) * 100)}%</Text>
            <ProgressBar progress={progress?.progress ?? 0} />
            <View style={styles.adventureStatsRow}>
              <View style={styles.miniStat}>
                <Text style={styles.miniStatLabel}>Remaining</Text>
                <Text style={styles.miniStatValue}>{formatTime(progress?.remainingSeconds ?? 0)}</Text>
              </View>
              <View style={styles.miniStat}>
                <Text style={styles.miniStatLabel}>Started Power</Text>
                <Text style={styles.miniStatValue}>{activeAdventure.heroPowerAtStart}</Text>
              </View>
            </View>
            <Pressable onPress={() => void updateAdventureStatus()} style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>
              <Text style={styles.secondaryButtonText}>Refresh</Text>
            </Pressable>
          </>
        )}
      </Card>
    </ScreenShell>
  );
}

function ScreenShell({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#0b0f1a',
    flex: 1,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingBottom: 32,
  },
  loading: {
    color: '#fff3d6',
    fontSize: 18,
  },
  title: {
    color: '#fff3d6',
    fontSize: 36,
    fontWeight: '900',
  },
  subtitle: {
    color: '#9fa9c4',
    fontSize: 15,
    marginTop: -10,
  },
  liveIsland: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#05070c',
    borderColor: '#2c3347',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 9,
    marginTop: 2,
    maxWidth: 310,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  liveDot: {
    backgroundColor: '#7f8aa5',
    borderRadius: 999,
    height: 9,
    width: 9,
  },
  liveDotReady: {
    backgroundColor: '#77d38b',
  },
  liveIslandText: {
    color: '#e7ecfb',
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '800',
  },
  heroCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
  },
  heroIcon: {
    fontSize: 56,
  },
  heroText: {
    flex: 1,
    gap: 8,
  },
  heroName: {
    color: '#fff3d6',
    fontSize: 24,
    fontWeight: '900',
  },
  heroLevel: {
    color: '#cdd5ec',
  },
  dashboardCard: {
    gap: 12,
  },
  dashboardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dashboardSubtitle: {
    color: '#aeb6cf',
    fontSize: 14,
    marginTop: -2,
  },
  dashboardBadge: {
    backgroundColor: '#111827',
    borderRadius: 999,
    fontSize: 24,
    overflow: 'hidden',
    padding: 10,
  },
  sectionTitle: {
    color: '#fff3d6',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 8,
  },
  bodyText: {
    color: '#cdd5ec',
    fontSize: 16,
    lineHeight: 23,
  },
  largeNumber: {
    color: '#f0b84b',
    fontSize: 38,
    fontWeight: '900',
    marginTop: 8,
  },
  readyPanel: {
    alignItems: 'center',
    backgroundColor: '#16261e',
    borderColor: '#77d38b',
    borderRadius: 18,
    borderWidth: 1,
    gap: 6,
    marginTop: 8,
    padding: 16,
  },
  readyIcon: {
    fontSize: 26,
  },
  readyText: {
    color: '#dfffe6',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },
  adventureStatsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  miniStat: {
    backgroundColor: '#141928',
    borderRadius: 16,
    flex: 1,
    padding: 12,
  },
  miniStatLabel: {
    color: '#8d98b4',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  miniStatValue: {
    color: '#fff3d6',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 5,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#c4822e',
    borderRadius: 16,
    marginTop: 16,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: '#fff7e5',
    fontSize: 16,
    fontWeight: '900',
  },
  claimButton: {
    backgroundColor: '#2ea85a',
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: '#273044',
    borderRadius: 16,
    marginTop: 14,
    paddingVertical: 13,
  },
  secondaryButtonText: {
    color: '#fff7e5',
    fontWeight: '800',
  },
  buttonPressed: {
    opacity: 0.82,
  },
});
