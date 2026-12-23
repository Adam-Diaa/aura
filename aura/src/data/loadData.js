import { RESEARCH, REGIONS, CASES } from './researchData.js';
import { DEMO } from './demoData.js';
import { DEMO_FALLBACK } from '../config.js';

export async function loadData() {
  const empty = REGIONS.length === 0 || CASES.length === 0;
  if (empty && DEMO_FALLBACK) {
    // Demo regions and cases only. Research text always comes from your file.
    return { research: RESEARCH, regions: DEMO.regions, cases: DEMO.cases, isDemo: true };
  }
  return { research: RESEARCH, regions: REGIONS, cases: CASES, isDemo: false };
}