/**
 * AI Displacement Index — Main Application
 * 
 * A dashboard tracking AI's impact on the tech job market.
 * Built with React, TypeScript, Recharts, and Tailwind CSS.
 * 
 * Features:
 * - Job Posting Trends (AI vs traditional SDE roles)
 * - Layoff Tracker with AI attribution analysis
 * - AI Investment vs Headcount correlation
 * - Earnings Call Sentiment Analysis
 * - Key Metrics Dashboard (Ghost GDP, displacement risk, sector impact)
 */

import { useState } from 'react';
import { Header, type TabId } from './components/Header';
import { OverviewPanel } from './components/OverviewPanel';
import { JobTrendsPanel } from './components/JobTrendsPanel';
import { LayoffPanel } from './components/LayoffPanel';
import { InvestmentPanel } from './components/InvestmentPanel';
import { SentimentPanel } from './components/SentimentPanel';

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  const renderPanel = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPanel />;
      case 'jobs':
        return <JobTrendsPanel />;
      case 'layoffs':
        return <LayoffPanel />;
      case 'investment':
        return <InvestmentPanel />;
      case 'sentiment':
        return <SentimentPanel />;
      default:
        return <OverviewPanel />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderPanel()}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              AI Displacement Index — Tracking AI's impact on tech employment
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>📊 Sample data for demonstration</span>
              <span>•</span>
              <a
                href="https://github.com/shrestha-tripathi/ai-displacement-index"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
