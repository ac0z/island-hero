import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DungeonCard } from '../components/DungeonCard';
import { dungeonCatalog } from '../data/dungeons';
import { useGameStore } from '../store/gameStore';
import { colors } from '../theme';

export default function DungeonsScreen() {
  const activeAdventure = useGameStore((state) => state.activeAdventure);
  const startAdventure = useGameStore((state) => state.startAdventure);
  const busy = Boolean(activeAdventure && activeAdventure.status !== 'claimed');

  const handleStart = async (dungeonId: string) => {
    await startAdventure(dungeonId);
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Dungeons</Text>
        <Text style={styles.subtitle}>Choose an arcane route, check risk, then dispatch Tiny Knight.</Text>
        {busy ? <Text style={styles.busy}>Your hero is already adventuring.</Text> : null}
        {dungeonCatalog.map((dungeon) => (
          <DungeonCard key={dungeon.id} dungeon={dungeon} disabled={busy} onStart={(dungeonId) => void handleStart(dungeonId)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: -8,
  },
  busy: {
    backgroundColor: 'rgba(168, 121, 255, 0.14)',
    borderColor: colors.violet,
    borderRadius: 16,
    borderWidth: 1,
    color: '#f1d8ff',
    fontWeight: '800',
    padding: 14,
  },
});
