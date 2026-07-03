import { getItemById } from './items';
import { createRestingEvent } from './adventureEvents';
import type { GameStateData } from '../types/game';

export function createInitialGameState(): GameStateData {
  const rustySword = getItemById('rusty_sword');
  const leatherVest = getItemById('leather_vest');

  if (!rustySword || !leatherVest) {
    throw new Error('Initial item catalog is missing required items.');
  }

  return {
    hero: {
      id: 'tiny_knight',
      name: 'Tiny Knight',
      level: 1,
      xp: 0,
      gold: 0,
      baseHP: 100,
      baseAttack: 10,
      baseDefense: 5,
      equippedWeaponId: rustySword.id,
      equippedArmorId: leatherVest.id,
    },
    inventory: [rustySword, leatherVest],
    currentEvent: createRestingEvent(),
  };
}
