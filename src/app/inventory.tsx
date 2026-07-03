import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ItemRow } from '../components/ItemRow';
import { useGameStore } from '../store/gameStore';
import type { Item } from '../types/game';

export default function InventoryScreen() {
  const hero = useGameStore((state) => state.hero);
  const inventory = useGameStore((state) => state.inventory);
  const equipItem = useGameStore((state) => state.equipItem);

  const sortedInventory = [...inventory].sort((a, b) => Number(isEquipped(b, hero)) - Number(isEquipped(a, hero)));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Inventory</Text>
        <Text style={styles.subtitle}>Equip a weapon and armor to raise Tiny Knight's power.</Text>
        {sortedInventory.map((item) => (
          <ItemRow
            key={item.id}
            item={item}
            equipped={isEquipped(item, hero)}
            onEquip={(itemId) => void equipItem(itemId)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function isEquipped(item: Item, hero: { equippedWeaponId?: string; equippedArmorId?: string }): boolean {
  return item.id === hero.equippedWeaponId || item.id === hero.equippedArmorId;
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#0b0f1a',
    flex: 1,
  },
  content: {
    gap: 14,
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
});
