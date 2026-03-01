/**
 * Key Metrics - Sample Data
 * 
 * Dashboard-level metrics including:
 * - Ghost GDP indicator (productivity gains from AI not reflected in employment)
 * - Displacement risk by role
 * - Top affected sectors
 * - Summary statistics
 */

export interface DisplacementRiskByRole {
  role: string;
  currentRisk: number; // 0-100 scale
  riskChange: number; // change in last 12 months
  estimatedJobsAtRisk: number;
  aiAlternative: string;
  timelineYears: number; // estimated years to significant displacement
}

export interface SectorImpact {
  sector: string;
  displacementScore: number; // 0-100
  aiAdoptionRate: number; // percentage
  layoffsLast12Months: number;
  aiJobsCreated: number;
  netImpact: number;
}

export interface GhostGDPData {
  quarter: string;
  /** GDP growth attributed to AI productivity */
  aiProductivityGrowthPercent: number;
  /** Employment growth (or decline) */
  employmentGrowthPercent: number;
  /** The "ghost" gap — productivity gains without proportional employment */
  ghostGapPercent: number;
}

export interface DashboardSummary {
  totalTechLayoffs2024: number;
  aiRelatedLayoffPercentage: number;
  aiJobPostingGrowthYoY: number;
  traditionalJobPostingDeclineYoY: number;
  averageDisplacementRisk: number;
  topRiskRole: string;
  totalAIInvestment2024Billions: number;
  ghostGDPGapPercent: number;
}

export const displacementRiskByRole: DisplacementRiskByRole[] = [
  { role: "Customer Support Agent", currentRisk: 88, riskChange: 22, estimatedJobsAtRisk: 2400000, aiAlternative: "AI Chatbots (ChatGPT, Claude)", timelineYears: 2 },
  { role: "Data Entry Clerk", currentRisk: 92, riskChange: 15, estimatedJobsAtRisk: 1800000, aiAlternative: "OCR + LLM Processing", timelineYears: 1 },
  { role: "Junior Developer", currentRisk: 65, riskChange: 30, estimatedJobsAtRisk: 900000, aiAlternative: "GitHub Copilot, Cursor, Devin", timelineYears: 3 },
  { role: "QA/Test Engineer", currentRisk: 72, riskChange: 25, estimatedJobsAtRisk: 650000, aiAlternative: "AI Testing Frameworks", timelineYears: 3 },
  { role: "Technical Writer", currentRisk: 78, riskChange: 28, estimatedJobsAtRisk: 320000, aiAlternative: "LLM Documentation Tools", timelineYears: 2 },
  { role: "UI/UX Designer", currentRisk: 45, riskChange: 18, estimatedJobsAtRisk: 280000, aiAlternative: "AI Design Tools (Galileo, Figma AI)", timelineYears: 4 },
  { role: "DevOps Engineer", currentRisk: 52, riskChange: 12, estimatedJobsAtRisk: 380000, aiAlternative: "AI Ops Platforms", timelineYears: 4 },
  { role: "Product Manager", currentRisk: 35, riskChange: 10, estimatedJobsAtRisk: 150000, aiAlternative: "AI Analytics & Decision Tools", timelineYears: 5 },
  { role: "ML Engineer", currentRisk: 15, riskChange: -5, estimatedJobsAtRisk: 20000, aiAlternative: "AutoML (partial)", timelineYears: 8 },
  { role: "Security Engineer", currentRisk: 28, riskChange: 5, estimatedJobsAtRisk: 120000, aiAlternative: "AI Threat Detection", timelineYears: 6 },
  { role: "Content Writer", currentRisk: 82, riskChange: 35, estimatedJobsAtRisk: 1200000, aiAlternative: "GPT-4, Claude, Gemini", timelineYears: 2 },
  { role: "Graphic Designer", currentRisk: 58, riskChange: 20, estimatedJobsAtRisk: 450000, aiAlternative: "Midjourney, DALL-E, Stable Diffusion", timelineYears: 3 },
];

export const sectorImpact: SectorImpact[] = [
  { sector: "Customer Service", displacementScore: 85, aiAdoptionRate: 72, layoffsLast12Months: 45000, aiJobsCreated: 5000, netImpact: -40000 },
  { sector: "Software Development", displacementScore: 55, aiAdoptionRate: 68, layoffsLast12Months: 28000, aiJobsCreated: 35000, netImpact: 7000 },
  { sector: "Content & Media", displacementScore: 78, aiAdoptionRate: 58, layoffsLast12Months: 22000, aiJobsCreated: 4000, netImpact: -18000 },
  { sector: "Finance & Accounting", displacementScore: 62, aiAdoptionRate: 45, layoffsLast12Months: 18000, aiJobsCreated: 8000, netImpact: -10000 },
  { sector: "Healthcare IT", displacementScore: 38, aiAdoptionRate: 32, layoffsLast12Months: 5000, aiJobsCreated: 12000, netImpact: 7000 },
  { sector: "EdTech", displacementScore: 72, aiAdoptionRate: 55, layoffsLast12Months: 15000, aiJobsCreated: 3000, netImpact: -12000 },
  { sector: "Cybersecurity", displacementScore: 30, aiAdoptionRate: 62, layoffsLast12Months: 8000, aiJobsCreated: 15000, netImpact: 7000 },
  { sector: "Cloud Infrastructure", displacementScore: 42, aiAdoptionRate: 70, layoffsLast12Months: 12000, aiJobsCreated: 20000, netImpact: 8000 },
];

export const ghostGDPData: GhostGDPData[] = [
  { quarter: "2023-Q1", aiProductivityGrowthPercent: 0.8, employmentGrowthPercent: -0.3, ghostGapPercent: 1.1 },
  { quarter: "2023-Q2", aiProductivityGrowthPercent: 1.2, employmentGrowthPercent: -0.2, ghostGapPercent: 1.4 },
  { quarter: "2023-Q3", aiProductivityGrowthPercent: 1.5, employmentGrowthPercent: -0.4, ghostGapPercent: 1.9 },
  { quarter: "2023-Q4", aiProductivityGrowthPercent: 1.8, employmentGrowthPercent: -0.1, ghostGapPercent: 1.9 },
  { quarter: "2024-Q1", aiProductivityGrowthPercent: 2.3, employmentGrowthPercent: -0.6, ghostGapPercent: 2.9 },
  { quarter: "2024-Q2", aiProductivityGrowthPercent: 2.8, employmentGrowthPercent: -0.5, ghostGapPercent: 3.3 },
  { quarter: "2024-Q3", aiProductivityGrowthPercent: 3.2, employmentGrowthPercent: -0.7, ghostGapPercent: 3.9 },
  { quarter: "2024-Q4", aiProductivityGrowthPercent: 3.8, employmentGrowthPercent: -0.4, ghostGapPercent: 4.2 },
];

export const dashboardSummary: DashboardSummary = {
  totalTechLayoffs2024: 78060,
  aiRelatedLayoffPercentage: 68.5,
  aiJobPostingGrowthYoY: 62.7,
  traditionalJobPostingDeclineYoY: -21.3,
  averageDisplacementRisk: 59.2,
  topRiskRole: "Data Entry Clerk",
  totalAIInvestment2024Billions: 181.5,
  ghostGDPGapPercent: 4.2,
};
