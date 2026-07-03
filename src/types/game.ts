export type ItemType = 'weapon' | 'armor';
export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic';
export type AdventureStatus = 'active' | 'completed' | 'claimed';
export type AdventureEventKind = 'walking' | 'fighting' | 'fleeing' | 'slashing' | 'sleeping' | 'looting' | 'guarding' | 'scouting';

export type Hero = {
  id: string;
  name: string;
  level: number;
  xp: number;
  gold: number;
  baseHP: number;
  baseAttack: number;
  baseDefense: number;
  equippedWeaponId?: string;
  equippedArmorId?: string;
};

export type HeroStats = {
  hp: number;
  attack: number;
  defense: number;
  power: number;
  xpToNextLevel: number;
};

export type Dungeon = {
  id: string;
  name: string;
  icon: string;
  durationSeconds: number;
  recommendedPower: number;
  baseGold: number;
  baseXP: number;
  riskLabel: string;
  possibleDropItemIds: string[];
  baseDropChance: number;
};

export type Adventure = {
  id: string;
  dungeonId: string;
  startTime: number;
  durationSeconds: number;
  heroPowerAtStart: number;
  status: AdventureStatus;
};

export type AdventureProgress = {
  elapsedSeconds: number;
  remainingSeconds: number;
  progress: number;
  isComplete: boolean;
};

export type Item = {
  id: string;
  name: string;
  type: ItemType;
  rarity: ItemRarity;
  attackBonus: number;
  defenseBonus: number;
};

export type RewardResult = {
  dungeonId: string;
  goldGained: number;
  xpGained: number;
  droppedItem?: Item;
  duplicateConvertedToGold?: number;
  leveledUp: boolean;
  newLevel?: number;
};

export type AdventureEvent = {
  id: string;
  kind: AdventureEventKind;
  title: string;
  description: string;
  emoji: string;
  createdAt: number;
};

export type GameStateData = {
  hero: Hero;
  inventory: Item[];
  activeAdventure?: Adventure;
  currentEvent?: AdventureEvent;
  lastReward?: RewardResult;
};
