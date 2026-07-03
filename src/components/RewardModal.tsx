import { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { getDungeonById } from '../data/dungeons';
import { colors, shadows } from '../theme';
import type { RewardResult } from '../types/game';

type RewardModalProps = {
  reward?: RewardResult;
  onContinue: () => void;
};

export function RewardModal({ reward, onContinue }: RewardModalProps) {
  const entrance = useRef(new Animated.Value(0)).current;
  const dungeon = reward ? getDungeonById(reward.dungeonId) : undefined;

  useEffect(() => {
    if (!reward) {
      entrance.setValue(0);
      return;
    }

    Animated.spring(entrance, {
      toValue: 1,
      friction: 7,
      tension: 90,
      useNativeDriver: true,
    }).start();
  }, [entrance, reward]);

  const scale = entrance.interpolate({
    inputRange: [0, 1],
    outputRange: [0.88, 1],
  });
  const translateY = entrance.interpolate({
    inputRange: [0, 1],
    outputRange: [32, 0],
  });

  return (
    <Modal animationType="fade" transparent visible={Boolean(reward)}>
      <View style={styles.backdrop}>
        <Animated.View style={[styles.modal, { opacity: entrance, transform: [{ scale }, { translateY }] }]}> 
          <Text style={styles.sparkles}>✦ ✦ ✦</Text>
          <Text style={styles.eyebrow}>Dungeon Completed</Text>
          <Text style={styles.title}>{dungeon?.icon} {dungeon?.name}</Text>
          <View style={styles.rewardGrid}>
            <View style={styles.rewardTile}>
              <Text style={styles.rewardLabel}>Gold</Text>
              <Text style={styles.reward}>+{reward?.goldGained ?? 0}</Text>
            </View>
            <View style={styles.rewardTile}>
              <Text style={styles.rewardLabel}>XP</Text>
              <Text style={styles.reward}>+{reward?.xpGained ?? 0}</Text>
            </View>
          </View>
          {reward?.droppedItem ? <Text style={styles.drop}>Drop: {reward.droppedItem.name}</Text> : <Text style={styles.drop}>No item drop this time.</Text>}
          {reward?.duplicateConvertedToGold ? <Text style={styles.drop}>Duplicate converted to +{reward.duplicateConvertedToGold} gold.</Text> : null}
          {reward?.leveledUp ? <Text style={styles.level}>Level up! Tiny Knight is now level {reward.newLevel}.</Text> : null}

          <Pressable onPress={onContinue} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Continue</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(5, 7, 12, 0.86)',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: 'rgba(21, 27, 46, 0.96)',
    borderColor: 'rgba(244, 182, 74, 0.55)',
    borderRadius: 28,
    borderWidth: 1,
    padding: 24,
    width: '100%',
    ...shadows.glowGold,
  },
  sparkles: {
    color: colors.gold,
    fontSize: 22,
    letterSpacing: 8,
    marginBottom: 10,
    textAlign: 'center',
  },
  eyebrow: {
    color: colors.cyan,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 10,
  },
  rewardGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  rewardTile: {
    backgroundColor: 'rgba(7, 13, 32, 0.74)',
    borderColor: 'rgba(244, 182, 74, 0.24)',
    borderRadius: 18,
    borderWidth: 1,
    flex: 1,
    padding: 14,
  },
  rewardLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  reward: {
    color: colors.goldLight,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 6,
  },
  drop: {
    color: colors.text,
    fontSize: 15,
    marginTop: 10,
  },
  level: {
    color: colors.emerald,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 12,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.goldDark,
    borderColor: 'rgba(255, 215, 154, 0.38)',
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 22,
    paddingVertical: 14,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonText: {
    color: '#fff7e5',
    fontSize: 16,
    fontWeight: '900',
  },
});
