// DEMO ONLY: invented placeholder data so the UI flow can be tested.
// These are NOT research results. Disable with DEMO_FALLBACK=false in config.js.
export const DEMO = {
  research: {
    title: 'Demo title (placeholder)',
    summary: 'This is placeholder text. Fill RESEARCH in src/data/researchData.js.',
    paperUrl: '',
  },
  regions: [
    { id: 'demo-a', label: 'Demo region A', position: [0.55, 0.1, 0.55] },
    { id: 'demo-b', label: 'Demo region B', position: [0.7, -0.5, 0.1] },
    { id: 'demo-c', label: 'Demo region C', position: [-0.5, -0.2, 0.55] },
  ],
  cases: [
    { id: 'demo-1', title: 'Demo case 1', description: 'Placeholder case.',
      truth: { regionId: 'demo-a' }, pinn: { regionId: 'demo-a', confidence: null } },
    { id: 'demo-2', title: 'Demo case 2', description: 'Placeholder case.',
      truth: { regionId: null }, pinn: { regionId: null, confidence: null } },
    { id: 'demo-3', title: 'Demo case 3', description: 'Placeholder case.',
      truth: { regionId: 'demo-c' }, pinn: { regionId: 'demo-c', confidence: null } },
  ],
};
