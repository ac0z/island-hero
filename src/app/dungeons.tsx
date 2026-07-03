import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DungeonCard } from '../components/DungeonCard';
import { dungeonCatalog } from '../data/dungeons';
import { useGameStore } from '../store/gameStore';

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
        <Text style={styles.subtitle}>Send Tiny Knight away, then come back when real time has passed.</Text>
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
    backgroundColor: '#0b0f1a',
    flex: 1,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    color: '#fff3d6',
    fontSize: 34,
    fontWeight: '900',
  },
  subtitle: {
    color: '#9fa9c4',
    fontSize: 15,
    lineHeight: 22,
    marginTop: -8,
  },
  busy: {
    backgroundColor: '#322536',
    borderColor: '#8a5a9f',
    borderRadius: 16,
    borderWidth: 1,
    color: '#f1d8ff',
    fontWeight: '800',
    padding: 14,
  },
});
