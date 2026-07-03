import type { Dungeon } from '../types/game';

export const dungeonCatalog: Dungeon[] = [
  {
    id: 'goblin_cave',
    name: 'Goblin Cave',
    icon: '🧌',
    durationSeconds: 300,
    recommendedPower: 20,
    baseGold: 25,
    baseXP: 15,
    riskLabel: 'Low',
    possibleDropItemIds: ['rusty_sword', 'leather_vest'],
    baseDropChance: 0.35,
  },
  {
    id: 'skeleton_crypt',
    name: 'Skeleton Crypt',
    icon: '💀',
    durationSeconds: 1200,
    recommendedPower: 60,
    baseGold: 100,
    baseXP: 60,
    riskLabel: 'Medium',
    possibleDropItemIds: ['bone_blade', 'crypt_armor'],
    baseDropChance: 0.3,
  },
  {
    id: 'dragon_ruins',
    name: 'Dragon Ruins',
    icon: '🐉',
    durationSeconds: 3600,
    recommendedPower: 150,
    baseGold: 350,
    baseXP: 180,
    riskLabel: 'High',
    possibleDropItemIds: ['dragonfang_sword', 'scaled_plate'],
    baseDropChance: 0.25,
  },
];

export function getDungeonById(dungeonId: string): Dungeon | undefined {
  return dungeonCatalog.find((dungeon) => dungeon.id === dungeonId);
}
