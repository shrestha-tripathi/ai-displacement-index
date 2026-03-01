/**
 * Header - Dashboard header with title and navigation tabs.
 */

import { Activity } from 'lucide-react';

export type TabId = 'overview' | 'jobs' | 'layoffs' | 'investment' | 'sentiment';

interface HeaderProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'jobs', label: 'Job Trends' },
  { id: 'layoffs', label: 'Layoffs' },
  { id: 'investment', label: 'Investment' },
  { id: 'sentiment', label: 'Sentiment' },
];

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Row */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <Activity className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                AI Displacement Index
              </h1>
              <p className="text-xs text-gray-400">
                Tracking AI's impact on the tech job market
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="animate-pulse-dot inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs text-gray-400">Sample Data</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex gap-1 -mb-px overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-indigo-400 bg-gray-800/50 border-b-2 border-indigo-400'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
