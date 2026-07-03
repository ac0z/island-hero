import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getItemById } from '../data/items';
import type { Dungeon } from '../types/game';
import { formatTime } from '../utils/formatTime';
import { Card } from './Card';

type DungeonCardProps = {
  dungeon: Dungeon;
  disabled: boolean;
  onStart: (dungeonId: string) => void;
};

export function DungeonCard({ dungeon, disabled, onStart }: DungeonCardProps) {
  const drops = dungeon.possibleDropItemIds
    .map((itemId) => getItemById(itemId)?.name)
    .filter(Boolean)
    .join(' / ');

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{dungeon.icon}</Text>
        <View style={styles.titleBlock}>
          <Text style={styles.name}>{dungeon.name}</Text>
          <Text style={styles.meta}>{formatTime(dungeon.durationSeconds)} · Risk: {dungeon.riskLabel}</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <Text style={styles.detail}>Power {dungeon.recommendedPower}</Text>
        <Text style={styles.detail}>Gold {dungeon.baseGold}</Text>
        <Text style={styles.detail}>XP {dungeon.baseXP}</Text>
        <Text style={styles.detail}>Drop {Math.round(dungeon.baseDropChance * 100)}%</Text>
      </View>

      <View style={styles.dropBox}>
        <Text style={styles.dropLabel}>Possible drops</Text>
        <Text style={styles.dropText}>{drops}</Text>
      </View>

      <Pressable
        disabled={disabled}
        onPress={() => onStart(dungeon.id)}
        style={({ pressed }) => [
          styles.button,
          disabled && styles.buttonDisabled,
          pressed && !disabled && styles.buttonPressed,
          pressed && !disabled && styles.buttonPressedScale,
        ]}
      >
        <Text style={styles.buttonText}>{disabled ? 'Hero Busy' : 'Start Adventure'}</Text>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 14,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  icon: {
    fontSize: 40,
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    color: '#fff3d6',
    fontSize: 21,
    fontWeight: '800',
  },
  meta: {
    color: '#9fa9c4',
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detail: {
    backgroundColor: '#141928',
    borderRadius: 999,
    color: '#cdd5ec',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  dropBox: {
    backgroundColor: '#111827',
    borderColor: '#2d354b',
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
  },
  dropLabel: {
    color: '#8d98b4',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  dropText: {
    color: '#fff3d6',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#c4822e',
    borderRadius: 16,
    paddingVertical: 13,
  },
  buttonDisabled: {
    backgroundColor: '#4c5367',
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonPressedScale: {
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#fff7e5',
    fontSize: 16,
    fontWeight: '800',
  },
});
