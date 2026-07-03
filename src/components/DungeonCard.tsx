import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getItemById } from '../data/items';
import { colors } from '../theme';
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
        <View style={styles.iconFrame}>
          <Text style={styles.icon}>{dungeon.icon}</Text>
        </View>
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
    gap: 16,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  icon: {
    fontSize: 38,
  },
  iconFrame: {
    alignItems: 'center',
    backgroundColor: 'rgba(84, 213, 253, 0.12)',
    borderColor: 'rgba(84, 213, 253, 0.35)',
    borderRadius: 20,
    borderWidth: 1,
    height: 62,
    justifyContent: 'center',
    width: 62,
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
  },
  meta: {
    color: colors.textMuted,
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detail: {
    backgroundColor: 'rgba(7, 13, 32, 0.62)',
    borderColor: 'rgba(84, 213, 253, 0.18)',
    borderWidth: 1,
    borderRadius: 999,
    color: colors.text,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  dropBox: {
    backgroundColor: 'rgba(7, 13, 32, 0.72)',
    borderColor: 'rgba(244, 182, 74, 0.22)',
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
  },
  dropLabel: {
    color: colors.cyan,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  dropText: {
    color: colors.goldLight,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.goldDark,
    borderColor: 'rgba(255, 215, 154, 0.35)',
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 13,
  },
  buttonDisabled: {
    backgroundColor: colors.surfaceHighest,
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
    fontWeight: '900',
  },
});
