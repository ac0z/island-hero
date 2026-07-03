import type { AdventureEvent, AdventureEventKind } from '../types/game';

type EventTemplate = Omit<AdventureEvent, 'id' | 'createdAt'>;

const eventTemplates: EventTemplate[] = [
  {
    kind: 'walking',
    title: 'Crossing the Ember Path',
    description: 'Tiny Knight marches toward the next room, shield up and boots smoking.',
    emoji: '🥾',
  },
  {
    kind: 'fighting',
    title: 'Enemy Clash',
    description: 'A dungeon brute blocks the path. Tiny Knight trades blows and holds the line.',
    emoji: '⚔️',
  },
  {
    kind: 'fleeing',
    title: 'Tactical Retreat',
    description: 'Too many claws in one corridor. Tiny Knight ducks under a trap and runs.',
    emoji: '💨',
  },
  {
    kind: 'slashing',
    title: 'Clean Sword Cut',
    description: 'One bright slash splits the darkness. The enemy drops before it can scream.',
    emoji: '✨',
  },
  {
    kind: 'sleeping',
    title: 'Campfire Rest',
    description: 'The dungeon is quiet for a moment. Tiny Knight naps beside a tiny flame.',
    emoji: '💤',
  },
  {
    kind: 'looting',
    title: 'Chest Check',
    description: 'Tiny Knight pries open a rusty chest and checks for anything useful.',
    emoji: '🧰',
  },
  {
    kind: 'guarding',
    title: 'Shield Wall',
    description: 'A heavy hit lands on the shield. Tiny Knight plants both feet and endures.',
    emoji: '🛡️',
  },
  {
    kind: 'scouting',
    title: 'Listening at the Door',
    description: 'Tiny Knight studies footsteps beyond the gate before choosing the next move.',
    emoji: '👀',
  },
];

export function createAdventureEvent(previousKind?: AdventureEventKind): AdventureEvent {
  const availableTemplates = eventTemplates.filter((template) => template.kind !== previousKind);
  const template = availableTemplates[Math.floor(Math.random() * availableTemplates.length)] ?? eventTemplates[0];
  const createdAt = Date.now();

  return {
    ...template,
    id: `${template.kind}_${createdAt}`,
    createdAt,
  };
}

export function createRestingEvent(): AdventureEvent {
  const createdAt = Date.now();

  return {
    id: `resting_${createdAt}`,
    kind: 'sleeping',
    title: 'Island Rest',
    description: 'Tiny Knight is sleeping at camp, waiting for your next command.',
    emoji: '💤',
    createdAt,
  };
}
