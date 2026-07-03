import type { Item } from '../types/game';

export const itemCatalog: Item[] = [
  {
    id: 'rusty_sword',
    name: 'Rusty Sword',
    type: 'weapon',
    rarity: 'common',
    attackBonus: 5,
    defenseBonus: 0,
  },
  {
    id: 'leather_vest',
    name: 'Leather Vest',
    type: 'armor',
    rarity: 'common',
    attackBonus: 0,
    defenseBonus: 5,
  },
  {
    id: 'bone_blade',
    name: 'Bone Blade',
    type: 'weapon',
    rarity: 'uncommon',
    attackBonus: 15,
    defenseBonus: 0,
  },
  {
    id: 'crypt_armor',
    name: 'Crypt Armor',
    type: 'armor',
    rarity: 'uncommon',
    attackBonus: 0,
    defenseBonus: 15,
  },
  {
    id: 'dragonfang_sword',
    name: 'Dragonfang Sword',
    type: 'weapon',
    rarity: 'rare',
    attackBonus: 40,
    defenseBonus: 0,
  },
  {
    id: 'scaled_plate',
    name: 'Scaled Plate',
    type: 'armor',
    rarity: 'rare',
    attackBonus: 0,
    defenseBonus: 40,
  },
];

export function getItemById(itemId: string): Item | undefined {
  return itemCatalog.find((item) => item.id === itemId);
}
