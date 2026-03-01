/**
 * Sentiment Analysis - Sample Data
 * 
 * Analyzes earnings call transcripts for AI-related sentiment.
 * Tracks how companies discuss AI efficiency, automation, and workforce changes.
 * 
 * To integrate real data:
 * - Use SEC EDGAR API for earnings transcripts
 * - Run NLP sentiment analysis on AI-related passages
 * - Map results to the interfaces below
 */

export interface EarningsCallSentiment {
  /** Company name */
  company: string;
  /** Quarter of the earnings call */
  quarter: string;
  /** Number of times "AI" mentioned in the call */
  aiMentions: number;
  /** Sentiment score for AI efficiency discussions (-1 to 1) */
  efficiencySentiment: number;
  /** Sentiment score for workforce-related AI discussions (-1 to 1) */
  workforceSentiment: number;
  /** Key phrases extracted from the call */
  keyPhrases: string[];
  /** Whether headcount reduction was announced */
  headcountReductionAnnounced: boolean;
}

export interface SentimentTrend {
  quarter: string;
  avgAiMentions: number;
  avgEfficiencySentiment: number;
  avgWorkforceSentiment: number;
  companiesWithReductions: number;
  totalCompaniesAnalyzed: number;
}

export const earningsCallSentiments: EarningsCallSentiment[] = [
  {
    company: "Microsoft", quarter: "2024-Q1", aiMentions: 78,
    efficiencySentiment: 0.85, workforceSentiment: 0.2,
    keyPhrases: ["Copilot driving productivity", "AI-first transformation", "operational efficiency through AI"],
    headcountReductionAnnounced: true
  },
  {
    company: "Google", quarter: "2024-Q1", aiMentions: 92,
    efficiencySentiment: 0.9, workforceSentiment: -0.1,
    keyPhrases: ["Gemini integration across products", "AI reducing operational costs", "restructuring for AI era"],
    headcountReductionAnnounced: true
  },
  {
    company: "Meta", quarter: "2024-Q1", aiMentions: 65,
    efficiencySentiment: 0.75, workforceSentiment: 0.3,
    keyPhrases: ["Year of efficiency continues", "AI-generated content moderation", "Llama driving innovation"],
    headcountReductionAnnounced: false
  },
  {
    company: "Amazon", quarter: "2024-Q1", aiMentions: 58,
    efficiencySentiment: 0.7, workforceSentiment: -0.2,
    keyPhrases: ["Bedrock platform growth", "warehouse automation", "AI replacing manual processes"],
    headcountReductionAnnounced: true
  },
  {
    company: "Salesforce", quarter: "2024-Q1", aiMentions: 45,
    efficiencySentiment: 0.8, workforceSentiment: -0.3,
    keyPhrases: ["Einstein AI embedded everywhere", "customer service automation", "fewer reps needed"],
    headcountReductionAnnounced: true
  },
  {
    company: "Microsoft", quarter: "2024-Q2", aiMentions: 95,
    efficiencySentiment: 0.92, workforceSentiment: 0.1,
    keyPhrases: ["Copilot adoption accelerating", "AI infrastructure investment", "productivity gains measurable"],
    headcountReductionAnnounced: false
  },
  {
    company: "Google", quarter: "2024-Q2", aiMentions: 105,
    efficiencySentiment: 0.88, workforceSentiment: -0.15,
    keyPhrases: ["AI Overviews launched", "efficiency gains from AI", "continued workforce optimization"],
    headcountReductionAnnounced: true
  },
  {
    company: "Meta", quarter: "2024-Q2", aiMentions: 82,
    efficiencySentiment: 0.85, workforceSentiment: 0.15,
    keyPhrases: ["AI-powered ad targeting", "Llama 3 open source strategy", "more with less people"],
    headcountReductionAnnounced: false
  },
  {
    company: "Amazon", quarter: "2024-Q2", aiMentions: 71,
    efficiencySentiment: 0.78, workforceSentiment: -0.25,
    keyPhrases: ["AI in logistics optimization", "automated customer service", "reduced headcount in operations"],
    headcountReductionAnnounced: true
  },
  {
    company: "Intuit", quarter: "2024-Q2", aiMentions: 52,
    efficiencySentiment: 0.82, workforceSentiment: -0.45,
    keyPhrases: ["AI-driven tax preparation", "replaced 1800 roles", "GenOS platform transformation"],
    headcountReductionAnnounced: true
  },
  {
    company: "Microsoft", quarter: "2024-Q3", aiMentions: 112,
    efficiencySentiment: 0.95, workforceSentiment: 0.05,
    keyPhrases: ["AI revenue inflection point", "Copilot enterprise adoption", "intelligent automation"],
    headcountReductionAnnounced: false
  },
  {
    company: "Google", quarter: "2024-Q3", aiMentions: 118,
    efficiencySentiment: 0.91, workforceSentiment: -0.2,
    keyPhrases: ["AI infrastructure scaling", "efficiency through Gemini", "optimized workforce allocation"],
    headcountReductionAnnounced: false
  },
  {
    company: "Klarna", quarter: "2024-Q3", aiMentions: 38,
    efficiencySentiment: 0.95, workforceSentiment: -0.7,
    keyPhrases: ["AI assistant handles 2/3 of chats", "700 agents replaced", "AI-first company"],
    headcountReductionAnnounced: true
  },
  {
    company: "Chegg", quarter: "2024-Q3", aiMentions: 42,
    efficiencySentiment: -0.3, workforceSentiment: -0.8,
    keyPhrases: ["ChatGPT impact on business", "existential AI threat", "significant workforce reduction"],
    headcountReductionAnnounced: true
  },
];

export const sentimentTrends: SentimentTrend[] = [
  { quarter: "2023-Q1", avgAiMentions: 32, avgEfficiencySentiment: 0.45, avgWorkforceSentiment: 0.1, companiesWithReductions: 8, totalCompaniesAnalyzed: 50 },
  { quarter: "2023-Q2", avgAiMentions: 41, avgEfficiencySentiment: 0.55, avgWorkforceSentiment: 0.0, companiesWithReductions: 12, totalCompaniesAnalyzed: 50 },
  { quarter: "2023-Q3", avgAiMentions: 52, avgEfficiencySentiment: 0.62, avgWorkforceSentiment: -0.1, companiesWithReductions: 15, totalCompaniesAnalyzed: 50 },
  { quarter: "2023-Q4", avgAiMentions: 58, avgEfficiencySentiment: 0.68, avgWorkforceSentiment: -0.15, companiesWithReductions: 18, totalCompaniesAnalyzed: 50 },
  { quarter: "2024-Q1", avgAiMentions: 68, avgEfficiencySentiment: 0.78, avgWorkforceSentiment: -0.2, companiesWithReductions: 22, totalCompaniesAnalyzed: 50 },
  { quarter: "2024-Q2", avgAiMentions: 82, avgEfficiencySentiment: 0.82, avgWorkforceSentiment: -0.3, companiesWithReductions: 28, totalCompaniesAnalyzed: 50 },
  { quarter: "2024-Q3", avgAiMentions: 95, avgEfficiencySentiment: 0.85, avgWorkforceSentiment: -0.35, companiesWithReductions: 32, totalCompaniesAnalyzed: 50 },
  { quarter: "2024-Q4", avgAiMentions: 105, avgEfficiencySentiment: 0.88, avgWorkforceSentiment: -0.4, companiesWithReductions: 35, totalCompaniesAnalyzed: 50 },
];
