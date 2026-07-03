import { create } from 'zustand';
import { createAdventureEvent, createRestingEvent } from '../data/adventureEvents';
import { dungeonCatalog, getDungeonById } from '../data/dungeons';
import { createInitialGameState } from '../data/initialState';
import { getItemById } from '../data/items';
import { getHeroStats } from '../game/calculations';
import { calculateClaimResult } from '../game/rewardCalculator';
import { getAdventureProgress } from '../game/time';
import { cancelAdventureNotifications, scheduleAdventureCompletionNotification } from '../services/notificationService';
import { clearGameState, loadGameState, saveGameState } from '../services/storageService';
import type { Adventure, AdventureProgress, GameStateData, HeroStats } from '../types/game';

type GameStore = GameStateData & {
  isInitialized: boolean;
  initializeGame: () => Promise<void>;
  saveGame: () => Promise<void>;
  startAdventure: (dungeonId: string) => Promise<void>;
  updateAdventureStatus: () => Promise<void>;
  claimRewards: () => Promise<void>;
  equipItem: (itemId: string) => Promise<void>;
  resetGame: () => Promise<void>;
  clearLastReward: () => Promise<void>;
  getHeroStats: () => HeroStats;
  getAdventureProgress: () => AdventureProgress | undefined;
};

const initialState = createInitialGameState();

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,
  isInitialized: false,

  initializeGame: async () => {
    const loadedState = await loadGameState();
    set({ ...loadedState, currentEvent: loadedState.currentEvent ?? createRestingEvent(), isInitialized: true });
    await get().updateAdventureStatus();
  },

  saveGame: async () => {
    const { hero, inventory, activeAdventure, currentEvent, lastReward } = get();
    await saveGameState({ hero, inventory, activeAdventure, currentEvent, lastReward });
  },

  startAdventure: async (dungeonId: string) => {
    const dungeon = getDungeonById(dungeonId);
    const currentAdventure = get().activeAdventure;

    if (!dungeon || (currentAdventure && currentAdventure.status !== 'claimed')) {
      return;
    }

    const stats = getHeroStats(get().hero);
    const startTime = Date.now();
    const adventure: Adventure = {
      id: `${dungeon.id}_${startTime}`,
      dungeonId: dungeon.id,
      startTime,
      durationSeconds: dungeon.durationSeconds,
      heroPowerAtStart: stats.power,
      status: 'active',
    };

    const currentEvent = createAdventureEvent();
    set({ activeAdventure: adventure, currentEvent, lastReward: undefined });
    await saveGameState({ hero: get().hero, inventory: get().inventory, activeAdventure: adventure, currentEvent, lastReward: undefined });
    await scheduleAdventureCompletionNotification(dungeon, startTime + dungeon.durationSeconds * 1000);
  },

  updateAdventureStatus: async () => {
    const adventure = get().activeAdventure;
    if (!adventure || adventure.status !== 'active') {
      return;
    }

    const progress = getAdventureProgress(adventure);
    if (!progress.isComplete) {
      const currentEvent = get().currentEvent;
      const eventAgeSeconds = currentEvent ? Math.floor((Date.now() - currentEvent.createdAt) / 1000) : Number.POSITIVE_INFINITY;

      if (eventAgeSeconds >= 12) {
        set({ currentEvent: createAdventureEvent(currentEvent?.kind) });
        await get().saveGame();
      }

      return;
    }

    const completedAdventure: Adventure = { ...adventure, status: 'completed' };
    set({ activeAdventure: completedAdventure, currentEvent: createAdventureEvent('looting') });
    await get().saveGame();
  },

  claimRewards: async () => {
    await get().updateAdventureStatus();
    const adventure = get().activeAdventure;

    if (!adventure || adventure.status !== 'completed') {
      return;
    }

    const nextState = calculateClaimResult(get(), adventure);
    nextState.currentEvent = createRestingEvent();
    set(nextState);
    await saveGameState(nextState);
    await cancelAdventureNotifications();
  },

  equipItem: async (itemId: string) => {
    const item = getItemById(itemId);
    const ownsItem = get().inventory.some((inventoryItem) => inventoryItem.id === itemId);

    if (!item || !ownsItem) {
      return;
    }

    const hero = {
      ...get().hero,
      equippedWeaponId: item.type === 'weapon' ? item.id : get().hero.equippedWeaponId,
      equippedArmorId: item.type === 'armor' ? item.id : get().hero.equippedArmorId,
    };

    set({ hero });
    await get().saveGame();
  },

  resetGame: async () => {
    const freshState = createInitialGameState();
    await clearGameState();
    await cancelAdventureNotifications();
    set({ ...freshState, isInitialized: true });
    await saveGameState(freshState);
  },

  clearLastReward: async () => {
    set({ lastReward: undefined });
    await get().saveGame();
  },

  getHeroStats: () => getHeroStats(get().hero),

  getAdventureProgress: () => {
    const adventure = get().activeAdventure;
    return adventure ? getAdventureProgress(adventure) : undefined;
  },
}));

export { dungeonCatalog };
