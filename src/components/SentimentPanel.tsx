/**
 * SentimentPanel - Earnings call sentiment analysis visualization.
 * Tracks how companies discuss AI efficiency vs workforce impact.
 */

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, BarChart, Bar, ScatterChart,
  Scatter, ZAxis,
} from 'recharts';
import { ChartCard } from './ChartCard';
import { LoadingSpinner } from './LoadingSpinner';
import { useData } from '../hooks/useData';
import { dataService } from '../services/dataService';
import { MessageSquare } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-xl">
      <p className="text-gray-300 text-sm font-medium mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number'
            ? (Math.abs(entry.value) < 2 ? entry.value.toFixed(2) : entry.value.toLocaleString())
            : entry.value}
        </p>
      ))}
    </div>
  );
};

export function SentimentPanel() {
  const trends = useData(() => dataService.getSentimentTrends());
  const calls = useData(() => dataService.getEarningsCallSentiments());

  if (trends.loading || calls.loading) return <LoadingSpinner />;

  const trendData = trends.data ?? [];
  const callData = calls.data ?? [];

  // Scatter data: AI mentions vs workforce sentiment
  const scatterData = callData.map(c => ({
    company: c.company,
    quarter: c.quarter,
    aiMentions: c.aiMentions,
    workforceSentiment: c.workforceSentiment,
    efficiencySentiment: c.efficiencySentiment,
    reduction: c.headcountReductionAnnounced,
  }));

  const latestTrend = trendData[trendData.length - 1];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            <p className="text-sm text-gray-400">Avg AI Mentions per Call</p>
          </div>
          <p className="text-2xl font-bold text-indigo-400">{latestTrend?.avgAiMentions}</p>
          <p className="text-sm text-emerald-400 mt-1">up from {trendData[0]?.avgAiMentions} in {trendData[0]?.quarter}</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-2">Efficiency Sentiment</p>
          <p className="text-2xl font-bold text-emerald-400">
            +{latestTrend?.avgEfficiencySentiment.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500 mt-1">overwhelmingly positive</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-2">Workforce Sentiment</p>
          <p className="text-2xl font-bold text-red-400">
            {latestTrend?.avgWorkforceSentiment.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500 mt-1">increasingly negative</p>
        </div>
      </div>

      {/* Sentiment Divergence Chart */}
      <ChartCard
        title="The Sentiment Divergence"
        subtitle="Companies love AI efficiency but workforce sentiment tells a different story"
      >
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="quarter" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} domain={[-1, 1]} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
            <Line
              type="monotone"
              dataKey="avgEfficiencySentiment"
              name="Efficiency Sentiment"
              stroke="#22c55e"
              strokeWidth={3}
              dot={{ fill: '#22c55e', r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="avgWorkforceSentiment"
              name="Workforce Sentiment"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Mentions Trend */}
        <ChartCard
          title="AI Mentions in Earnings Calls"
          subtitle="Average number of times 'AI' is mentioned per earnings call"
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="quarter" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgAiMentions" name="Avg AI Mentions" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Companies Announcing Reductions */}
        <ChartCard
          title="Companies Announcing Headcount Reductions"
          subtitle="Out of 50 companies tracked per quarter"
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="quarter" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} domain={[0, 50]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="companiesWithReductions" name="Companies with Reductions" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* AI Mentions vs Workforce Sentiment Scatter */}
      <ChartCard
        title="AI Mentions vs Workforce Sentiment"
        subtitle="Each dot is a company earnings call — more AI mentions often correlates with negative workforce sentiment"
      >
        <ResponsiveContainer width="100%" height={320}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              type="number"
              dataKey="aiMentions"
              name="AI Mentions"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'AI Mentions', position: 'bottom', fill: '#9ca3af', fontSize: 12, offset: -5 }}
            />
            <YAxis
              type="number"
              dataKey="workforceSentiment"
              name="Workforce Sentiment"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              domain={[-1, 1]}
              label={{ value: 'Workforce Sentiment', angle: -90, position: 'insideLeft', fill: '#9ca3af', fontSize: 12 }}
            />
            <ZAxis type="number" dataKey="efficiencySentiment" range={[50, 400]} />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-xl">
                    <p className="text-white font-medium">{d.company} ({d.quarter})</p>
                    <p className="text-sm text-indigo-300">AI Mentions: {d.aiMentions}</p>
                    <p className="text-sm text-red-300">Workforce Sentiment: {d.workforceSentiment.toFixed(2)}</p>
                    <p className="text-sm text-emerald-300">Efficiency Sentiment: {d.efficiencySentiment.toFixed(2)}</p>
                    {d.reduction && <p className="text-sm text-red-400 mt-1">⚠ Headcount reduction announced</p>}
                  </div>
                );
              }}
            />
            <Scatter
              name="Earnings Calls"
              data={scatterData}
              fill="#818cf8"
              fillOpacity={0.7}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Notable Earnings Call Quotes */}
      <ChartCard
        title="Notable Earnings Call Highlights"
        subtitle="Key phrases from recent earnings calls mentioning AI workforce impact"
      >
        <div className="space-y-3">
          {callData.slice(0, 8).map((call, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-3 rounded-lg bg-gray-900/50 border border-gray-700/30"
            >
              <div className="shrink-0">
                <span className={`inline-block w-2 h-2 rounded-full mt-2 ${
                  call.headcountReductionAnnounced ? 'bg-red-400' : 'bg-emerald-400'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-white">{call.company}</span>
                  <span className="text-xs text-gray-500">{call.quarter}</span>
                  {call.headcountReductionAnnounced && (
                    <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
                      layoffs announced
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {call.keyPhrases.map((phrase, j) => (
                    <span
                      key={j}
                      className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md border border-gray-700"
                    >
                      "{phrase}"
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs text-gray-400">AI mentions</p>
                <p className="text-lg font-bold text-indigo-400">{call.aiMentions}</p>
              </div>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}
