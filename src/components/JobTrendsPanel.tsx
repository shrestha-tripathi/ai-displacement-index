/**
 * JobTrendsPanel - Visualizes job posting trends over time.
 * Shows the shifting ratio of AI vs traditional SDE roles.
 */

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend,
} from 'recharts';
import { ChartCard } from './ChartCard';
import { LoadingSpinner } from './LoadingSpinner';
import { useData } from '../hooks/useData';
import { dataService } from '../services/dataService';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-xl">
      <p className="text-gray-300 text-sm font-medium mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
        </p>
      ))}
    </div>
  );
};

export function JobTrendsPanel() {
  const { data, loading } = useData(() => dataService.getJobPostingTrends());

  if (loading) return <LoadingSpinner />;

  const chartData = data ?? [];

  // Calculate the "crossover" point where AI postings overtake
  const latestData = chartData[chartData.length - 1];
  const earliestData = chartData[0];

  return (
    <div className="space-y-6">
      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-1">AI Engineering Postings</p>
          <p className="text-2xl font-bold text-indigo-400">
            {latestData?.aiEngineering.toLocaleString()}
          </p>
          <p className="text-sm text-emerald-400 mt-1">
            +{Math.round(((latestData?.aiEngineering ?? 0) / (earliestData?.aiEngineering ?? 1) - 1) * 100)}% since {earliestData?.month}
          </p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-1">Traditional SDE Postings</p>
          <p className="text-2xl font-bold text-red-400">
            {latestData?.traditionalSDE.toLocaleString()}
          </p>
          <p className="text-sm text-red-400 mt-1">
            {Math.round(((latestData?.traditionalSDE ?? 0) / (earliestData?.traditionalSDE ?? 1) - 1) * 100)}% since {earliestData?.month}
          </p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-1">AI Share of Tech Postings</p>
          <p className="text-2xl font-bold text-amber-400">
            {latestData?.aiPercentage}%
          </p>
          <p className="text-sm text-amber-400 mt-1">
            up from {earliestData?.aiPercentage}%
          </p>
        </div>
      </div>

      {/* Stacked Area: All job categories */}
      <ChartCard
        title="Job Postings by Category"
        subtitle="Monthly job posting volume across tech role categories"
      >
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="gradAI" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradSDE" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradDS" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradDevOps" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#eab308" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="month"
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              interval={5}
            />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
            <Area type="monotone" dataKey="aiEngineering" name="AI/ML Engineering" stroke="#818cf8" fill="url(#gradAI)" strokeWidth={2} />
            <Area type="monotone" dataKey="traditionalSDE" name="Traditional SDE" stroke="#64748b" fill="url(#gradSDE)" strokeWidth={2} />
            <Area type="monotone" dataKey="dataScience" name="Data Science" stroke="#22c55e" fill="url(#gradDS)" strokeWidth={2} />
            <Area type="monotone" dataKey="devOps" name="DevOps" stroke="#eab308" fill="url(#gradDevOps)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* AI Percentage Line Chart */}
      <ChartCard
        title="AI's Share of Tech Hiring"
        subtitle="AI/ML roles as a percentage of total tech job postings — the relentless climb"
      >
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="month"
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              interval={5}
            />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} unit="%" />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="aiPercentage"
              name="AI % of Tech Postings"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#f59e0b' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
