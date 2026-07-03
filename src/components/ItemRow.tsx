import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Item } from '../types/game';
import { Card } from './Card';

const rarityColors: Record<Item['rarity'], string> = {
  common: '#d2d7e2',
  uncommon: '#77d38b',
  rare: '#72a7ff',
  epic: '#c88cff',
};

type ItemRowProps = {
  item: Item;
  equipped: boolean;
  onEquip: (itemId: string) => void;
};

export function ItemRow({ item, equipped, onEquip }: ItemRowProps) {
  return (
    <Card style={[styles.card, equipped && styles.cardEquipped]}>
      <Text style={styles.itemIcon}>{item.type === 'weapon' ? '⚔️' : '🛡️'}</Text>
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
    borderColor: '#f0b84b',
    shadowColor: '#f0b84b',
    shadowOpacity: 0.2,
    shadowRadius: 18,
  },
  itemIcon: {
    fontSize: 30,
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#fff3d6',
    fontSize: 18,
    fontWeight: '800',
  },
  rarity: {
    fontSize: 12,
    fontWeight: '800',
  },
  rarityPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderWidth: 1,
    marginTop: 6,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  bonus: {
    color: '#aeb6cf',
    marginTop: 6,
  },
  button: {
    backgroundColor: '#c4822e',
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  buttonEquipped: {
    backgroundColor: '#41506b',
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonPressedScale: {
    transform: [{ scale: 0.96 }],
  },
  buttonText: {
    color: '#fff7e5',
    fontWeight: '800',
  },
});
