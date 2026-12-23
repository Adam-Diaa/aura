// =====================  EDIT ME  =====================
// Everything you need to fill in for the app lives in this file
// and in src/data/researchData.js.

export const TEAM = {
  name: '',               // TODO: team name shown on the splash screen
  logo: 'Aura.png',      // TODO: put your logo in /public and change the path
  tagline: '',            // optional line under the team name
};

export const SPLASH_MS = 2500;   // splash duration (2-3 seconds)

// 3D heart model (.glb). Leave '' to use the built-in placeholder heart.
// Put the file in /public, e.g. '/models/heart.glb'
export const MODEL_URL = 'models/Heart.glb';
// Name of the mesh (inside the .glb) of the ventricle your research targets.
// Used in the guide step. Leave '' to accept a click on any part of the model.
export const TARGET_MESH_NAME = '';

// Show clearly-labeled demo data while the real data arrays are empty.
// Set to false once you have real data (or to see the empty states).
export const DEMO_FALLBACK = true;

// Scoring (distance between region centers, in model units)
export const SCORING = {
  maxPoints: 100,
  exactDistance: 0.15,   // closer than this = full points
  maxDistance: 1.2,      // farther than this = 0 points; in between = partial
  healthyCorrect: 100,   // points for correctly choosing "Healthy"
};

// Reward tiers, checked from top to bottom
export const REWARDS = [
  { min: 90, icon: '🏅', label: 'Gold badge' },
  { min: 50, icon: '⭐', label: 'Sticker' },
  { min: 1,  icon: '🍬', label: 'Candy' },
  { min: 0,  icon: '🔁', label: 'Try again' },
];

// Layer colors
export const COLORS = { truth: '#22d3ee', pinn: '#f59e0b', player: '#e2e8f0' };
