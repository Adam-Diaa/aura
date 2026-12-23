import { SCORING } from '../config.js';

// guess / target: [x, y, z] points, or null.
// target === null means the case is healthy (no white point).
// guess  === null means the player chose "Healthy".
export function scoreGuess(guess, target, cfg = SCORING) {
  if (target === null) {
    return guess === null
      ? { points: cfg.healthyCorrect, verdict: 'healthy-correct' }
      : { points: 0, verdict: 'false-alarm' };
  }
  if (guess === null) return { points: 0, verdict: 'missed' };

  const d = Math.hypot(guess[0] - target[0], guess[1] - target[1], guess[2] - target[2]);
  if (d <= cfg.exactDistance) return { points: cfg.maxPoints, verdict: 'exact', distance: d };
  if (d >= cfg.maxDistance) return { points: 0, verdict: 'far', distance: d };
  const t = (d - cfg.exactDistance) / (cfg.maxDistance - cfg.exactDistance);
  return { points: Math.round(cfg.maxPoints * (1 - t)), verdict: 'near', distance: d };
}

export const VERDICT_TEXT = {
  exact: 'You found the point.',
  near: 'Close. You were near the point.',
  far: 'Too far from the point.',
  missed: 'There was a white point, but you chose Healthy.',
  'healthy-correct': 'Correct. There was no white point.',
  'false-alarm': 'There was no white point in this case.',
};
