import type { ResearchProject } from "@/types/research-project";

export const researchProjects: readonly ResearchProject[] = [
  { title: "CMSF-Net: A Causal Mamba Sensor Fusion Network for Robust Vehicle Localization", description: "Rijul Raj, Anup Aprem, Ambily George, and Anuj Mohamed. Peer-reviewed paper accepted and presented at the 18th Symposium Sensor Data Fusion: Trends, Solutions, and Applications (SDF 2026), Bonn, Germany, November 23–25, 2026. First author. Conference papers are expected to be submitted for publication; IEEE publication is not yet confirmed.", topics: ["First Author", "SDF 2026", "Mamba", "Sensor Fusion", "Vehicle Localization"], url: "/projects/cmsf-net", status: "Peer-reviewed · Accepted & Presented" },
  { title: "Causal Mamba Radar Tracking with Learned Residual Correction", description: "A synthetic single-target study of causal state estimation from radar range–bearing sequences, with a learned residual correction to a geometric coarse state.", topics: ["Mamba", "State-Space Models", "Radar Tracking", "Single-Target Estimation"], url: "/projects/mamba-radar-tracking", status: "Manuscript in preparation" },
];
