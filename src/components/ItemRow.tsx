import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, shadows } from '../theme';
import type { Item } from '../types/game';
import { Card } from './Card';

const rarityColors: Record<Item['rarity'], string> = {
  common: colors.text,
  uncommon: colors.emerald,
  rare: colors.cyan,
  epic: colors.violet,
};

type ItemRowProps = {
  item: Item;
  equipped: boolean;
  onEquip: (itemId: string) => void;
};

export function ItemRow({ item, equipped, onEquip }: ItemRowProps) {
  return (
    <Card style={[styles.card, equipped && styles.cardEquipped, { borderColor: rarityColors[item.rarity] }]}>
      <View style={[styles.iconFrame, { borderColor: rarityColors[item.rarity] }]}>
        <Text style={styles.itemIcon}>{item.type === 'weapon' ? '⚔️' : '🛡️'}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={[styles.rarityPill, { borderColor: rarityColors[item.rarity] }]}>
          <Text style={[styles.rarity, { color: rarityColors[item.rarity] }]}>{item.rarity.toUpperCase()} · {item.type}</Text>
        </View>
        <Text style={styles.bonus}>ATK +{item.attackBonus} · DEF +{item.defenseBonus}</Text>
      </View>
      <Pressable
        disabled={equipped}
        onPress={() => onEquip(item.id)}
        style={({ pressed }) => [
          styles.button,
          equipped && styles.buttonEquipped,
          pressed && !equipped && styles.buttonPressed,
          pressed && !equipped && styles.buttonPressedScale,
        ]}
      >
        <Text style={styles.buttonText}>{equipped ? 'Equipped' : 'Equip'}</Text>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  cardEquipped: {
    ...shadows.glowGold,
  },
  iconFrame: {
    alignItems: 'center',
    backgroundColor: 'rgba(7, 13, 32, 0.72)',
    borderRadius: 16,
    borderWidth: 1,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  itemIcon: {
    fontSize: 30,
  },
  info: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  rarity: {
    fontSize: 12,
    fontWeight: '800',
  },
  rarityPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(7, 13, 32, 0.5)',
    borderRadius: 999,
    borderWidth: 1,
    marginTop: 6,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  bonus: {
    color: colors.textMuted,
    marginTop: 6,
  },
  button: {
    backgroundColor: colors.goldDark,
    borderRadius: 14,
    borderColor: 'rgba(255, 215, 154, 0.36)',
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  buttonEquipped: {
    backgroundColor: colors.emeraldDark,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonPressedScale: {
    transform: [{ scale: 0.96 }],
  },
  buttonText: {
    color: '#fff7e5',
    fontWeight: '900',
  },
});
