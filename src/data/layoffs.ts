/**
 * Layoff Tracker - Sample Data
 * 
 * Tracks tech industry layoffs with company details, headcount,
 * and whether AI was cited as a factor. Modeled after layoffs.fyi data structure.
 * 
 * To integrate real data:
 * - Scrape layoffs.fyi or use their API (if available)
 * - Map to the LayoffEvent interface
 * - Replace the sample data export
 */

export interface LayoffEvent {
  /** Date of layoff announcement */
  date: string;
  /** Company name */
  company: string;
  /** Number of employees laid off */
  headcount: number;
  /** Percentage of workforce affected */
  percentageOfWorkforce: number;
  /** Industry sector */
  sector: string;
  /** Whether AI/automation was cited as a factor */
  aiCited: boolean;
  /** Brief reason or context */
  reason: string;
}

export interface MonthlyLayoffSummary {
  month: string;
  totalLayoffs: number;
  aiRelatedLayoffs: number;
  companiesAffected: number;
  topSectors: string[];
}

export const layoffEvents: LayoffEvent[] = [
  { date: "2024-01-10", company: "Google", headcount: 1000, percentageOfWorkforce: 0.5, sector: "Big Tech", aiCited: true, reason: "Restructuring to focus on AI priorities" },
  { date: "2024-01-12", company: "Amazon", headcount: 500, percentageOfWorkforce: 0.03, sector: "Big Tech", aiCited: true, reason: "Shifting resources to AI and automation" },
  { date: "2024-01-15", company: "Unity", headcount: 1800, percentageOfWorkforce: 25, sector: "Gaming", aiCited: false, reason: "Company restructuring and cost reduction" },
  { date: "2024-01-18", company: "Discord", headcount: 170, percentageOfWorkforce: 17, sector: "Social", aiCited: false, reason: "Refocusing business priorities" },
  { date: "2024-02-05", company: "Snap", headcount: 528, percentageOfWorkforce: 10, sector: "Social", aiCited: true, reason: "Investing in AI while reducing other areas" },
  { date: "2024-02-13", company: "Cisco", headcount: 4250, percentageOfWorkforce: 5, sector: "Networking", aiCited: true, reason: "Pivoting to AI-driven networking solutions" },
  { date: "2024-02-20", company: "DocuSign", headcount: 400, percentageOfWorkforce: 6, sector: "SaaS", aiCited: true, reason: "Automating workflows with AI" },
  { date: "2024-03-05", company: "Apple", headcount: 614, percentageOfWorkforce: 0.4, sector: "Big Tech", aiCited: true, reason: "Canceled EV project, shifting to AI" },
  { date: "2024-03-12", company: "Lacework", headcount: 300, percentageOfWorkforce: 30, sector: "Cybersecurity", aiCited: false, reason: "Market conditions and merger" },
  { date: "2024-03-20", company: "IBM", headcount: 3900, percentageOfWorkforce: 1.5, sector: "Enterprise", aiCited: true, reason: "Replacing back-office roles with AI" },
  { date: "2024-04-02", company: "Tesla", headcount: 14000, percentageOfWorkforce: 10, sector: "Automotive", aiCited: true, reason: "Increasing automation in manufacturing" },
  { date: "2024-04-15", company: "Byju's", headcount: 4000, percentageOfWorkforce: 20, sector: "EdTech", aiCited: false, reason: "Financial difficulties" },
  { date: "2024-04-22", company: "Salesforce", headcount: 700, percentageOfWorkforce: 1, sector: "SaaS", aiCited: true, reason: "Integrating Einstein AI across products" },
  { date: "2024-05-08", company: "Intuit", headcount: 1800, percentageOfWorkforce: 10, sector: "FinTech", aiCited: true, reason: "AI-driven reorganization" },
  { date: "2024-05-15", company: "Spotify", headcount: 200, percentageOfWorkforce: 2, sector: "Media", aiCited: true, reason: "Automated podcast and content curation" },
  { date: "2024-06-01", company: "Microsoft", headcount: 1500, percentageOfWorkforce: 0.7, sector: "Big Tech", aiCited: true, reason: "Reorganizing around Copilot and AI" },
  { date: "2024-06-10", company: "Chegg", headcount: 440, percentageOfWorkforce: 23, sector: "EdTech", aiCited: true, reason: "ChatGPT disrupting homework help market" },
  { date: "2024-06-18", company: "Dropbox", headcount: 528, percentageOfWorkforce: 16, sector: "Cloud", aiCited: true, reason: "AI replacing core product features" },
  { date: "2024-07-05", company: "UKG", headcount: 2200, percentageOfWorkforce: 14, sector: "HR Tech", aiCited: true, reason: "AI automation of HR workflows" },
  { date: "2024-07-15", company: "Intel", headcount: 15000, percentageOfWorkforce: 15, sector: "Semiconductor", aiCited: false, reason: "Cost reduction and competitive pressure" },
  { date: "2024-08-01", company: "Dell", headcount: 12500, percentageOfWorkforce: 10, sector: "Hardware", aiCited: true, reason: "AI-driven sales and support automation" },
  { date: "2024-08-12", company: "Bumble", headcount: 350, percentageOfWorkforce: 30, sector: "Social", aiCited: true, reason: "AI matchmaking replacing manual curation" },
  { date: "2024-09-03", company: "Klarna", headcount: 700, percentageOfWorkforce: 15, sector: "FinTech", aiCited: true, reason: "AI chatbot replacing 700 customer service agents" },
  { date: "2024-09-15", company: "Stack Overflow", headcount: 150, percentageOfWorkforce: 28, sector: "Developer Tools", aiCited: true, reason: "ChatGPT reducing platform usage" },
  { date: "2024-10-01", company: "Duolingo", headcount: 100, percentageOfWorkforce: 10, sector: "EdTech", aiCited: true, reason: "Replacing contract translators with AI" },
  { date: "2024-10-18", company: "Workday", headcount: 1750, percentageOfWorkforce: 8, sector: "Enterprise", aiCited: true, reason: "AI-driven product consolidation" },
  { date: "2024-11-05", company: "Grammarly", headcount: 230, percentageOfWorkforce: 15, sector: "AI/Writing", aiCited: true, reason: "Restructuring amid AI competition" },
  { date: "2024-11-20", company: "Zoom", headcount: 150, percentageOfWorkforce: 2, sector: "Communication", aiCited: true, reason: "AI-first product transformation" },
  { date: "2024-12-02", company: "SAP", headcount: 8000, percentageOfWorkforce: 7, sector: "Enterprise", aiCited: true, reason: "Shifting 8000 roles to AI-focused positions" },
  { date: "2024-12-15", company: "Twilio", headcount: 300, percentageOfWorkforce: 5, sector: "Communication", aiCited: true, reason: "AI automation of customer engagement" },
];

export const monthlyLayoffSummary: MonthlyLayoffSummary[] = [
  { month: "2024-01", totalLayoffs: 3470, aiRelatedLayoffs: 1500, companiesAffected: 4, topSectors: ["Big Tech", "Gaming", "Social"] },
  { month: "2024-02", totalLayoffs: 5178, aiRelatedLayoffs: 4778, companiesAffected: 3, topSectors: ["Social", "Networking", "SaaS"] },
  { month: "2024-03", totalLayoffs: 4814, aiRelatedLayoffs: 4514, companiesAffected: 3, topSectors: ["Big Tech", "Enterprise", "Cybersecurity"] },
  { month: "2024-04", totalLayoffs: 18700, aiRelatedLayoffs: 14700, companiesAffected: 3, topSectors: ["Automotive", "EdTech", "SaaS"] },
  { month: "2024-05", totalLayoffs: 2000, aiRelatedLayoffs: 2000, companiesAffected: 2, topSectors: ["FinTech", "Media"] },
  { month: "2024-06", totalLayoffs: 2468, aiRelatedLayoffs: 2468, companiesAffected: 3, topSectors: ["Big Tech", "EdTech", "Cloud"] },
  { month: "2024-07", totalLayoffs: 17200, aiRelatedLayoffs: 2200, companiesAffected: 2, topSectors: ["HR Tech", "Semiconductor"] },
  { month: "2024-08", totalLayoffs: 12850, aiRelatedLayoffs: 12850, companiesAffected: 2, topSectors: ["Hardware", "Social"] },
  { month: "2024-09", totalLayoffs: 850, aiRelatedLayoffs: 850, companiesAffected: 2, topSectors: ["FinTech", "Developer Tools"] },
  { month: "2024-10", totalLayoffs: 1850, aiRelatedLayoffs: 1850, companiesAffected: 2, topSectors: ["EdTech", "Enterprise"] },
  { month: "2024-11", totalLayoffs: 380, aiRelatedLayoffs: 380, companiesAffected: 2, topSectors: ["AI/Writing", "Communication"] },
  { month: "2024-12", totalLayoffs: 8300, aiRelatedLayoffs: 8300, companiesAffected: 2, topSectors: ["Enterprise", "Communication"] },
];
