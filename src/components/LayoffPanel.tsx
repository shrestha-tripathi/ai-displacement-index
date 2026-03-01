/**
 * LayoffPanel - Visualizes tech layoff data and AI attribution.
 * Includes monthly trends, individual events, and AI correlation.
 */

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell,
} from 'recharts';
import { ChartCard } from './ChartCard';
import { LoadingSpinner } from './LoadingSpinner';
import { useData } from '../hooks/useData';
import { dataService } from '../services/dataService';
import { AlertTriangle, Bot } from 'lucide-react';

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

const COLORS = ['#ef4444', '#374151'];

export function LayoffPanel() {
  const monthly = useData(() => dataService.getMonthlyLayoffSummary());
  const events = useData(() => dataService.getLayoffEvents());

  if (monthly.loading || events.loading) return <LoadingSpinner />;

  const monthlyData = monthly.data ?? [];
  const eventData = events.data ?? [];

  // Calculate AI vs non-AI totals for pie chart
  const totalLayoffs = eventData.reduce((sum, e) => sum + e.headcount, 0);
  const aiLayoffs = eventData.filter(e => e.aiCited).reduce((sum, e) => sum + e.headcount, 0);
  const pieData = [
    { name: 'AI-Cited', value: aiLayoffs },
    { name: 'Other Reasons', value: totalLayoffs - aiLayoffs },
  ];

  // Top layoffs by headcount
  const topLayoffs = [...eventData].sort((a, b) => b.headcount - a.headcount).slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <p className="text-sm text-gray-400">Total Layoffs Tracked</p>
          </div>
          <p className="text-2xl font-bold text-red-400">{totalLayoffs.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">across {eventData.length} companies</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Bot className="w-4 h-4 text-indigo-400" />
            <p className="text-sm text-gray-400">AI-Cited Layoffs</p>
          </div>
          <p className="text-2xl font-bold text-indigo-400">{aiLayoffs.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">{Math.round(aiLayoffs / totalLayoffs * 100)}% of total</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-2">Most Affected Sector</p>
          <p className="text-2xl font-bold text-amber-400">Big Tech</p>
          <p className="text-sm text-gray-500 mt-1">followed by Enterprise & EdTech</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Layoffs Bar Chart */}
        <ChartCard
          title="Monthly Layoff Trends"
          subtitle="Total vs AI-related layoffs by month"
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
              <Bar dataKey="totalLayoffs" name="Total Layoffs" fill="#64748b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="aiRelatedLayoffs" name="AI-Related" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* AI Attribution Pie */}
        <ChartCard
          title="AI Attribution"
          subtitle="Was AI cited as a factor?"
        >
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                label={(props: any) => `${props.name ?? ''} ${((Number(props.percent) || 0) * 100).toFixed(0)}%`}
              >
                {pieData.map((_entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: unknown) => (typeof value === 'number' ? value.toLocaleString() : String(value ?? ''))}
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                itemStyle={{ color: '#d1d5db' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Top Layoff Events Table */}
      <ChartCard
        title="Largest Layoff Events"
        subtitle="Top 10 by headcount — companies that explicitly cited AI shown with 🤖"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Date</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Company</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Headcount</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">% Workforce</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Sector</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody>
              {topLayoffs.map((event) => (
                <tr key={`${event.company}-${event.date}`} className="border-b border-gray-800 hover:bg-gray-700/30 transition-colors">
                  <td className="py-3 px-4 text-gray-300 font-mono text-xs">{event.date}</td>
                  <td className="py-3 px-4 text-white font-medium">
                    {event.aiCited && <span className="mr-1">🤖</span>}
                    {event.company}
                  </td>
                  <td className="py-3 px-4 text-right text-red-400 font-mono">{event.headcount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-gray-300">{event.percentageOfWorkforce}%</td>
                  <td className="py-3 px-4 text-gray-300">{event.sector}</td>
                  <td className="py-3 px-4 text-gray-400 text-xs max-w-xs truncate">{event.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}
