import { getDungeonById } from '../data/dungeons';
import { getItemById } from '../data/items';
import type { Adventure, GameStateData, Hero, Item, RewardResult } from '../types/game';
import { clamp } from '../utils/clamp';
import { getXpToNextLevel } from './calculations';

const duplicateGoldByRarity: Record<Item['rarity'], number> = {
  common: 10,
  uncommon: 30,
  rare: 100,
  epic: 250,
};

export function calculateClaimResult(state: GameStateData, adventure: Adventure): GameStateData {
  const dungeon = getDungeonById(adventure.dungeonId);

  if (!dungeon) {
    return state;
  }

  const powerRatio = adventure.heroPowerAtStart / dungeon.recommendedPower;
  const goldMultiplier = clamp(powerRatio, 0.4, 1.5);
  const xpMultiplier = clamp(powerRatio, 0.5, 1.3);
  const baseGold = Math.floor(dungeon.baseGold * goldMultiplier);
  const xpGained = Math.floor(dungeon.baseXP * xpMultiplier);
  let goldGained = baseGold;

  let finalDropChance = dungeon.baseDropChance;
  if (powerRatio >= 1.5) {
    finalDropChance += 0.15;
  }
  if (powerRatio < 0.75) {
    finalDropChance -= 0.15;
  }
  finalDropChance = clamp(finalDropChance, 0.05, 0.6);

  let droppedItem: Item | undefined;
  let duplicateConvertedToGold: number | undefined;
  let inventory = state.inventory;

  if (Math.random() <= finalDropChance) {
    const randomDropId = dungeon.possibleDropItemIds[Math.floor(Math.random() * dungeon.possibleDropItemIds.length)];
    const item = getItemById(randomDropId);

    if (item) {
      droppedItem = item;
      const alreadyOwned = state.inventory.some((ownedItem) => ownedItem.id === item.id);

      if (alreadyOwned) {
        duplicateConvertedToGold = duplicateGoldByRarity[item.rarity];
        goldGained += duplicateConvertedToGold;
      } else {
        inventory = [...state.inventory, item];
      }
    }
  }

  const { hero, leveledUp, newLevel } = applyExperience(state.hero, xpGained, goldGained);
  const lastReward: RewardResult = {
    dungeonId: dungeon.id,
    goldGained,
    xpGained,
    droppedItem,
    duplicateConvertedToGold,
    leveledUp,
    newLevel,
  };

  return {
    hero,
    inventory,
    activeAdventure: undefined,
    currentEvent: state.currentEvent,
    lastReward,
  };
}

function applyExperience(hero: Hero, xpGained: number, goldGained: number): { hero: Hero; leveledUp: boolean; newLevel?: number } {
  let nextHero: Hero = {
    ...hero,
    xp: hero.xp + xpGained,
    gold: hero.gold + goldGained,
  };
  let leveledUp = false;

  while (nextHero.xp >= getXpToNextLevel(nextHero.level)) {
    nextHero = {
      ...nextHero,
      xp: nextHero.xp - getXpToNextLevel(nextHero.level),
      level: nextHero.level + 1,
      baseHP: nextHero.baseHP + 10,
      baseAttack: nextHero.baseAttack + 3,
      baseDefense: nextHero.baseDefense + 2,
    };
    leveledUp = true;
  }

  return {
    hero: nextHero,
    leveledUp,
    newLevel: leveledUp ? nextHero.level : undefined,
  };
}
