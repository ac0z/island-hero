import type { Adventure, AdventureProgress } from '../types/game';

export function getAdventureProgress(adventure: Adventure, now = Date.now()): AdventureProgress {
  const elapsedSeconds = Math.max(0, Math.floor((now - adventure.startTime) / 1000));
  const remainingSeconds = Math.max(adventure.durationSeconds - elapsedSeconds, 0);
  const progress = Math.min(elapsedSeconds / adventure.durationSeconds, 1);

  return {
    elapsedSeconds,
    remainingSeconds,
    progress,
    isComplete: elapsedSeconds >= adventure.durationSeconds,
  };
}
