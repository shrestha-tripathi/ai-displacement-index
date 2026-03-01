# AI Displacement Index

> A dashboard tracking AI's impact on the tech job market.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite)

## Overview

The AI Displacement Index is a data visualization dashboard that tracks how AI is reshaping the tech job market. It combines job posting trends, layoff data, investment analysis, and earnings call sentiment to paint a comprehensive picture of AI-driven workforce displacement.

![Dashboard Screenshot](screenshots/placeholder.png)

## Features

### 📊 Key Metrics Dashboard
- **Ghost GDP Gap** — Measures the disconnect between AI-driven productivity gains and employment growth
- **Displacement Risk by Role** — Risk scores for different tech roles (Data Entry Clerk at 92%, Customer Support at 88%)
- **Sector Impact Analysis** — Net job impact across sectors with AI adoption rates

### 📈 Job Posting Trends
- AI/ML Engineering vs Traditional SDE posting volumes over time
- Tracks the "crossover" as AI roles overtake traditional postings
- Data Science and DevOps category tracking

### 💀 Layoff Tracker
- 30+ tracked layoff events with AI attribution flags
- Monthly trend visualization (total vs AI-related)
- Companies that explicitly cited AI as a factor marked with 🤖
- Pie chart showing AI-cited vs other reasons

### 💰 AI Investment vs Headcount
- Quarterly AI investment vs net headcount changes
- Company-level breakdown (AI roles added vs non-AI roles cut)
- AI acquisitions trend tracking
- Shows the "great divergence" pattern

### 🧠 Sentiment Analysis
- Earnings call AI mention frequency tracking
- Efficiency vs workforce sentiment divergence
- Scatter plot correlating AI mentions with workforce sentiment
- Notable earnings call phrase extraction

## Tech Stack

- **React 19** + **TypeScript** — UI framework
- **Recharts** — Data visualization (charts, graphs)
- **Tailwind CSS 4** — Utility-first styling
- **Vite 6** — Build tooling and dev server
- **Lucide React** — Icon library

## Project Structure

```
ai-displacement-index/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Navigation header with tabs
│   │   ├── MetricCard.tsx   # Reusable KPI card
│   │   ├── ChartCard.tsx    # Chart wrapper component
│   │   ├── LoadingSpinner.tsx
│   │   ├── OverviewPanel.tsx    # Main dashboard view
│   │   ├── JobTrendsPanel.tsx   # Job posting analysis
│   │   ├── LayoffPanel.tsx      # Layoff tracker
│   │   ├── InvestmentPanel.tsx  # Investment correlation
│   │   └── SentimentPanel.tsx   # Sentiment analysis
│   ├── data/                # Sample datasets (JSON-structured TS)
│   │   ├── index.ts         # Barrel export
│   │   ├── jobPostings.ts   # Job posting trend data
│   │   ├── layoffs.ts       # Layoff events + monthly summaries
│   │   ├── investments.ts   # AI investment + company data
│   │   ├── sentiment.ts     # Earnings call sentiment data
│   │   └── metrics.ts       # Dashboard KPIs + risk data
│   ├── services/
│   │   └── dataService.ts   # Async data fetching layer
│   ├── hooks/
│   │   └── useData.ts       # Generic async data hook
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind + custom styles
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Data Architecture

The project uses a **clean data layer** that makes it easy to swap sample data for real APIs:

1. **Data files** (`src/data/`) — TypeScript files with typed interfaces and sample data
2. **Data service** (`src/services/dataService.ts`) — Async fetcher functions that return typed data
3. **React hook** (`src/hooks/useData.ts`) — Generic hook for loading/error/data state management

To plug in a real API:
```ts
// In dataService.ts, replace:
async getLayoffEvents(): Promise<LayoffEvent[]> {
  await simulateDelay();
  return layoffEvents; // sample data
}

// With:
async getLayoffEvents(): Promise<LayoffEvent[]> {
  const response = await fetch('https://api.layoffs.fyi/v1/events');
  return response.json();
}
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/shrestha-tripathi/ai-displacement-index.git
cd ai-displacement-index
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Future Improvements

- [ ] Real-time data from layoffs.fyi scraping
- [ ] LinkedIn API integration for live job posting data
- [ ] SEC EDGAR integration for real earnings call transcripts
- [ ] NLP sentiment analysis pipeline
- [ ] Time range filters and date pickers
- [ ] Export charts as PNG/PDF
- [ ] Responsive mobile layout improvements
- [ ] Dark/light theme toggle

## License

MIT

---

*Built to track what the headlines won't quantify.*
