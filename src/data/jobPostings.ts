/**
 * Job Posting Trends - Sample Data
 * 
 * Tracks the ratio of AI/ML engineering roles vs traditional SDE roles
 * over time. Structured to accept real data from LinkedIn API, Indeed API,
 * or similar job posting aggregators.
 * 
 * Data format designed for easy API integration:
 * - Replace fetchJobPostingTrends() with real API call
 * - Keep the JobPostingDataPoint interface as the contract
 */

export interface JobPostingDataPoint {
  /** Month in YYYY-MM format */
  month: string;
  /** Number of AI/ML Engineer postings */
  aiEngineering: number;
  /** Number of traditional SDE postings */
  traditionalSDE: number;
  /** Number of Data Science postings */
  dataScience: number;
  /** Number of DevOps/Platform postings */
  devOps: number;
  /** AI roles as percentage of total tech postings */
  aiPercentage: number;
}

export const jobPostingData: JobPostingDataPoint[] = [
  { month: "2022-01", aiEngineering: 2400, traditionalSDE: 45000, dataScience: 8200, devOps: 12000, aiPercentage: 3.6 },
  { month: "2022-02", aiEngineering: 2600, traditionalSDE: 46200, dataScience: 8400, devOps: 12300, aiPercentage: 3.7 },
  { month: "2022-03", aiEngineering: 2800, traditionalSDE: 47500, dataScience: 8700, devOps: 12500, aiPercentage: 3.9 },
  { month: "2022-04", aiEngineering: 2900, traditionalSDE: 48000, dataScience: 8900, devOps: 12800, aiPercentage: 4.0 },
  { month: "2022-05", aiEngineering: 3100, traditionalSDE: 47800, dataScience: 9100, devOps: 12600, aiPercentage: 4.3 },
  { month: "2022-06", aiEngineering: 3200, traditionalSDE: 46500, dataScience: 9000, devOps: 12400, aiPercentage: 4.5 },
  { month: "2022-07", aiEngineering: 3000, traditionalSDE: 44000, dataScience: 8600, devOps: 11800, aiPercentage: 4.5 },
  { month: "2022-08", aiEngineering: 3100, traditionalSDE: 42000, dataScience: 8300, devOps: 11200, aiPercentage: 4.8 },
  { month: "2022-09", aiEngineering: 3300, traditionalSDE: 40500, dataScience: 8100, devOps: 10800, aiPercentage: 5.3 },
  { month: "2022-10", aiEngineering: 3500, traditionalSDE: 38000, dataScience: 7800, devOps: 10200, aiPercentage: 5.9 },
  { month: "2022-11", aiEngineering: 3800, traditionalSDE: 35000, dataScience: 7500, devOps: 9800, aiPercentage: 6.8 },
  { month: "2022-12", aiEngineering: 4200, traditionalSDE: 33000, dataScience: 7200, devOps: 9400, aiPercentage: 7.8 },
  { month: "2023-01", aiEngineering: 4800, traditionalSDE: 32000, dataScience: 7000, devOps: 9200, aiPercentage: 9.1 },
  { month: "2023-02", aiEngineering: 5500, traditionalSDE: 31500, dataScience: 6800, devOps: 9000, aiPercentage: 10.4 },
  { month: "2023-03", aiEngineering: 6200, traditionalSDE: 31000, dataScience: 6600, devOps: 8800, aiPercentage: 11.8 },
  { month: "2023-04", aiEngineering: 7100, traditionalSDE: 30500, dataScience: 6500, devOps: 8600, aiPercentage: 13.5 },
  { month: "2023-05", aiEngineering: 7800, traditionalSDE: 30000, dataScience: 6400, devOps: 8500, aiPercentage: 14.8 },
  { month: "2023-06", aiEngineering: 8500, traditionalSDE: 29500, dataScience: 6200, devOps: 8300, aiPercentage: 16.2 },
  { month: "2023-07", aiEngineering: 9200, traditionalSDE: 29000, dataScience: 6100, devOps: 8100, aiPercentage: 17.5 },
  { month: "2023-08", aiEngineering: 9800, traditionalSDE: 28500, dataScience: 5900, devOps: 8000, aiPercentage: 18.8 },
  { month: "2023-09", aiEngineering: 10500, traditionalSDE: 28000, dataScience: 5800, devOps: 7800, aiPercentage: 20.2 },
  { month: "2023-10", aiEngineering: 11200, traditionalSDE: 27500, dataScience: 5600, devOps: 7600, aiPercentage: 21.6 },
  { month: "2023-11", aiEngineering: 11800, traditionalSDE: 27000, dataScience: 5500, devOps: 7500, aiPercentage: 22.8 },
  { month: "2023-12", aiEngineering: 12500, traditionalSDE: 26800, dataScience: 5400, devOps: 7400, aiPercentage: 24.0 },
  { month: "2024-01", aiEngineering: 13200, traditionalSDE: 26500, dataScience: 5200, devOps: 7200, aiPercentage: 25.3 },
  { month: "2024-02", aiEngineering: 14000, traditionalSDE: 26000, dataScience: 5100, devOps: 7000, aiPercentage: 26.8 },
  { month: "2024-03", aiEngineering: 14800, traditionalSDE: 25500, dataScience: 5000, devOps: 6800, aiPercentage: 28.4 },
  { month: "2024-04", aiEngineering: 15500, traditionalSDE: 25000, dataScience: 4800, devOps: 6600, aiPercentage: 29.9 },
  { month: "2024-05", aiEngineering: 16200, traditionalSDE: 24500, dataScience: 4700, devOps: 6500, aiPercentage: 31.2 },
  { month: "2024-06", aiEngineering: 17000, traditionalSDE: 24000, dataScience: 4600, devOps: 6300, aiPercentage: 32.7 },
  { month: "2024-07", aiEngineering: 17800, traditionalSDE: 23500, dataScience: 4500, devOps: 6200, aiPercentage: 34.2 },
  { month: "2024-08", aiEngineering: 18500, traditionalSDE: 23000, dataScience: 4400, devOps: 6000, aiPercentage: 35.7 },
  { month: "2024-09", aiEngineering: 19200, traditionalSDE: 22500, dataScience: 4300, devOps: 5900, aiPercentage: 37.0 },
  { month: "2024-10", aiEngineering: 20000, traditionalSDE: 22000, dataScience: 4200, devOps: 5800, aiPercentage: 38.5 },
  { month: "2024-11", aiEngineering: 20800, traditionalSDE: 21500, dataScience: 4100, devOps: 5700, aiPercentage: 40.0 },
  { month: "2024-12", aiEngineering: 21500, traditionalSDE: 21000, dataScience: 4000, devOps: 5600, aiPercentage: 41.2 },
];
