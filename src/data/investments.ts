/**
 * AI Investment vs Headcount - Sample Data
 * 
 * Tracks the correlation between AI investment announcements 
 * and subsequent headcount changes at major tech companies.
 * 
 * To integrate real data:
 * - Pull from Crunchbase API for investment data
 * - SEC filings / earnings reports for headcount
 * - Map to the interfaces below
 */

export interface InvestmentDataPoint {
  /** Quarter in YYYY-QN format */
  quarter: string;
  /** Total AI investment in billions USD */
  aiInvestmentBillions: number;
  /** Total tech headcount change (net) in thousands */
  headcountChangeThousands: number;
  /** Cumulative AI investment since tracking began */
  cumulativeInvestment: number;
  /** Number of AI-focused acquisitions */
  aiAcquisitions: number;
}

export interface CompanyInvestment {
  company: string;
  aiInvestment2024Billions: number;
  headcountChange2024: number;
  aiHeadcountGrowth: number;
  nonAiHeadcountGrowth: number;
}

export const investmentVsHeadcount: InvestmentDataPoint[] = [
  { quarter: "2022-Q1", aiInvestmentBillions: 8.2, headcountChangeThousands: 45, cumulativeInvestment: 8.2, aiAcquisitions: 12 },
  { quarter: "2022-Q2", aiInvestmentBillions: 9.1, headcountChangeThousands: 38, cumulativeInvestment: 17.3, aiAcquisitions: 15 },
  { quarter: "2022-Q3", aiInvestmentBillions: 10.5, headcountChangeThousands: 12, cumulativeInvestment: 27.8, aiAcquisitions: 18 },
  { quarter: "2022-Q4", aiInvestmentBillions: 12.3, headcountChangeThousands: -28, cumulativeInvestment: 40.1, aiAcquisitions: 22 },
  { quarter: "2023-Q1", aiInvestmentBillions: 15.8, headcountChangeThousands: -65, cumulativeInvestment: 55.9, aiAcquisitions: 28 },
  { quarter: "2023-Q2", aiInvestmentBillions: 18.2, headcountChangeThousands: -42, cumulativeInvestment: 74.1, aiAcquisitions: 35 },
  { quarter: "2023-Q3", aiInvestmentBillions: 22.5, headcountChangeThousands: -35, cumulativeInvestment: 96.6, aiAcquisitions: 41 },
  { quarter: "2023-Q4", aiInvestmentBillions: 28.1, headcountChangeThousands: -18, cumulativeInvestment: 124.7, aiAcquisitions: 48 },
  { quarter: "2024-Q1", aiInvestmentBillions: 35.2, headcountChangeThousands: -52, cumulativeInvestment: 159.9, aiAcquisitions: 55 },
  { quarter: "2024-Q2", aiInvestmentBillions: 42.8, headcountChangeThousands: -38, cumulativeInvestment: 202.7, aiAcquisitions: 62 },
  { quarter: "2024-Q3", aiInvestmentBillions: 48.5, headcountChangeThousands: -45, cumulativeInvestment: 251.2, aiAcquisitions: 70 },
  { quarter: "2024-Q4", aiInvestmentBillions: 55.0, headcountChangeThousands: -30, cumulativeInvestment: 306.2, aiAcquisitions: 78 },
];

export const companyInvestments: CompanyInvestment[] = [
  { company: "Microsoft", aiInvestment2024Billions: 13.0, headcountChange2024: -2500, aiHeadcountGrowth: 8500, nonAiHeadcountGrowth: -11000 },
  { company: "Google", aiInvestment2024Billions: 12.0, headcountChange2024: -3200, aiHeadcountGrowth: 6200, nonAiHeadcountGrowth: -9400 },
  { company: "Amazon", aiInvestment2024Billions: 10.0, headcountChange2024: -8000, aiHeadcountGrowth: 5000, nonAiHeadcountGrowth: -13000 },
  { company: "Meta", aiInvestment2024Billions: 9.5, headcountChange2024: -1500, aiHeadcountGrowth: 7000, nonAiHeadcountGrowth: -8500 },
  { company: "Apple", aiInvestment2024Billions: 5.0, headcountChange2024: -800, aiHeadcountGrowth: 3000, nonAiHeadcountGrowth: -3800 },
  { company: "Nvidia", aiInvestment2024Billions: 3.5, headcountChange2024: 5200, aiHeadcountGrowth: 5800, nonAiHeadcountGrowth: -600 },
  { company: "OpenAI", aiInvestment2024Billions: 6.6, headcountChange2024: 800, aiHeadcountGrowth: 800, nonAiHeadcountGrowth: 0 },
  { company: "Anthropic", aiInvestment2024Billions: 4.0, headcountChange2024: 600, aiHeadcountGrowth: 600, nonAiHeadcountGrowth: 0 },
];
