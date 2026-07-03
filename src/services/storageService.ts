import AsyncStorage from '@react-native-async-storage/async-storage';
import { createInitialGameState } from '../data/initialState';
import type { GameStateData } from '../types/game';

export const STORAGE_KEY = 'island_hero_game_state_v1';

export async function loadGameState(): Promise<GameStateData> {
  try {
    const rawState = await AsyncStorage.getItem(STORAGE_KEY);
    if (!rawState) {
      return createInitialGameState();
    }

    const parsedState = JSON.parse(rawState) as Partial<GameStateData>;

    if (!parsedState.hero || !Array.isArray(parsedState.inventory)) {
      return createInitialGameState();
    }

    return {
      hero: parsedState.hero,
      inventory: parsedState.inventory,
      activeAdventure: parsedState.activeAdventure,
      currentEvent: parsedState.currentEvent,
      lastReward: parsedState.lastReward,
    };
  } catch {
    return createInitialGameState();
  }
}

export async function saveGameState(state: GameStateData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export async function clearGameState(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
