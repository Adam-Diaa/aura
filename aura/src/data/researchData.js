// =====================  PUT YOUR REAL DATA HERE  =====================
// All arrays are intentionally empty. Nothing below is a research result.

// Text shown in "Read the Research".
export const RESEARCH = {
  title: 'DeepMyo',        // TODO: paper title
  summary: 'DeepMyo-3D is an AI-powered framework designed to identify and reconstruct hidden ventricular scar tissue responsible for potentially dangerous cardiac arrhythmias, particularly ventricular tachycardia (VT). The project addresses a major challenge in cardiac electrophysiology: conventional catheter-based mapping captures electrical activity only at the hearts surface, making it difficult to accurately detect the location, depth, and extent of scar tissue buried within the ventricular wall. To overcome this limitation, the proposed framework introduces a dual-network 3D Physics-Informed Neural Network (PINN) that combines deep learning with cardiac electrophysiology equations and realistic myocardial fiber orientation. One network learns the propagation of electrical waves through the heart, while the other estimates tissue conductivity to identify regions associated with fibrosis. Additionally, a three-stage depth-wise calibration pipeline improves reconstruction accuracy by compensating for signal attenuation in deeper tissue layers. The framework was evaluated using two independent simulation environments, MATLAB and openCARP, covering both transmural and completely hidden mid-myocardial scar geometries. Experimental results demonstrated significant improvements in 3D scar reconstruction, achieving Dice scores of 0.726 and 0.721, respectively, with reductions in diffusivity reconstruction error exceeding 83% in both benchmarks. Overall, DeepMyo-3D demonstrates the potential of combining artificial intelligence, mathematical modeling, and biomedical engineering to provide more accurate 3D visualization of hidden cardiac abnormalities, potentially supporting improved diagnosis and future pre-ablation treatment planning',      // TODO: short summary (plain text; blank lines make paragraphs)
  paperUrl: 'paper.pdf',     // TODO: link or '/paper.pdf' (put the PDF in /public)
};

// Selectable regions on the heart. positions are [x, y, z] in the model's space.
// Example: { id: 'lv-anterior', label: 'LV anterior wall', position: [0.4, 0.1, 0.5] }
export const REGIONS = [];

// Prepared cases (pick the ones where the PINN prediction was correct).
// regionId: null means "healthy / no fibrosis".
// layer is optional: { position:[x,y,z], radius } for a simple blob, or
// { meshUrl:'/models/case1_truth.glb' } for a real segmentation mesh.
// confidence: a number 0-1 ONLY if your model really outputs it, else null.
//
// {
//   id: 'case-01',
//   title: 'Case 1',
//   description: 'Surface voltage map shown to the player (optional).',
//   truth: { regionId: 'lv-anterior', layer: null },
//   pinn:  { regionId: 'lv-anterior', layer: null, confidence: null },
// }
export const CASES = [];
