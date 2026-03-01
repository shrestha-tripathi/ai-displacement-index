/**
 * Data Fetching Layer
 * 
 * Provides async interfaces for all data sources.
 * Currently returns sample data, but designed to be swapped out
 * for real API calls without changing component code.
 * 
 * Usage:
 *   const data = await dataService.getJobPostingTrends();
 * 
 * To integrate a real API:
 *   1. Implement the fetch logic in the corresponding method
 *   2. Ensure the return type matches the interface
 *   3. No component changes needed
 */

import {
  type JobPostingDataPoint,
  jobPostingData,
  type LayoffEvent,
  type MonthlyLayoffSummary,
  layoffEvents,
  monthlyLayoffSummary,
  type InvestmentDataPoint,
  type CompanyInvestment,
  investmentVsHeadcount,
  companyInvestments,
  type EarningsCallSentiment,
  type SentimentTrend,
  earningsCallSentiments,
  sentimentTrends,
  type DisplacementRiskByRole,
  type SectorImpact,
  type GhostGDPData,
  type DashboardSummary,
  displacementRiskByRole,
  sectorImpact,
  ghostGDPData,
  dashboardSummary,
} from '../data';

/** Simulates network delay for realistic async behavior */
const simulateDelay = (ms: number = 200) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export const dataService = {
  /**
   * Fetch job posting trends over time.
   * Future: Replace with LinkedIn API / Indeed API integration.
   */
  async getJobPostingTrends(): Promise<JobPostingDataPoint[]> {
    await simulateDelay();
    return jobPostingData;
  },

  /**
   * Fetch individual layoff events.
   * Future: Scrape layoffs.fyi or use their data export.
   */
  async getLayoffEvents(): Promise<LayoffEvent[]> {
    await simulateDelay();
    return layoffEvents;
  },

  /**
   * Fetch monthly layoff summaries.
   * Future: Aggregate from layoffs.fyi API.
   */
  async getMonthlyLayoffSummary(): Promise<MonthlyLayoffSummary[]> {
    await simulateDelay();
    return monthlyLayoffSummary;
  },

  /**
   * Fetch AI investment vs headcount data by quarter.
   * Future: Pull from Crunchbase, PitchBook, or SEC filings.
   */
  async getInvestmentVsHeadcount(): Promise<InvestmentDataPoint[]> {
    await simulateDelay();
    return investmentVsHeadcount;
  },

  /**
   * Fetch per-company AI investment data.
   * Future: Combine data from earnings reports and press releases.
   */
  async getCompanyInvestments(): Promise<CompanyInvestment[]> {
    await simulateDelay();
    return companyInvestments;
  },

  /**
   * Fetch individual earnings call sentiment analyses.
   * Future: Process SEC EDGAR transcripts with NLP.
   */
  async getEarningsCallSentiments(): Promise<EarningsCallSentiment[]> {
    await simulateDelay();
    return earningsCallSentiments;
  },

  /**
   * Fetch aggregated sentiment trends over time.
   * Future: Aggregate from real sentiment analysis pipeline.
   */
  async getSentimentTrends(): Promise<SentimentTrend[]> {
    await simulateDelay();
    return sentimentTrends;
  },

  /**
   * Fetch displacement risk ratings by role.
   * Future: Build from job posting analysis + AI capability tracking.
   */
  async getDisplacementRiskByRole(): Promise<DisplacementRiskByRole[]> {
    await simulateDelay();
    return displacementRiskByRole;
  },

  /**
   * Fetch sector impact analysis.
   * Future: Cross-reference layoff data with industry reports.
   */
  async getSectorImpact(): Promise<SectorImpact[]> {
    await simulateDelay();
    return sectorImpact;
  },

  /**
   * Fetch Ghost GDP data.
   * Future: Calculate from BLS productivity data vs employment data.
   */
  async getGhostGDPData(): Promise<GhostGDPData[]> {
    await simulateDelay();
    return ghostGDPData;
  },

  /**
   * Fetch dashboard summary statistics.
   * Future: Aggregate from all other data sources in real-time.
   */
  async getDashboardSummary(): Promise<DashboardSummary> {
    await simulateDelay();
    return dashboardSummary;
  },
};
