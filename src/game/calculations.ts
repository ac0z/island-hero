import { getItemById } from '../data/items';
import type { Hero, HeroStats } from '../types/game';

export function getXpToNextLevel(level: number): number {
  return level * 100;
}

export function getHeroStats(hero: Hero): HeroStats {
  const weapon = hero.equippedWeaponId ? getItemById(hero.equippedWeaponId) : undefined;
  const armor = hero.equippedArmorId ? getItemById(hero.equippedArmorId) : undefined;
  const attack = hero.baseAttack + (weapon?.attackBonus ?? 0);
  const defense = hero.baseDefense + (armor?.defenseBonus ?? 0);

  return {
    hp: hero.baseHP,
    attack,
    defense,
    power: attack + defense,
    xpToNextLevel: getXpToNextLevel(hero.level),
  };
}
