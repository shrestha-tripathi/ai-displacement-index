/**
 * InvestmentPanel - AI Investment vs Headcount correlation.
 * Shows the divergence between AI spending and workforce changes.
 */

import {
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, BarChart, Cell, ReferenceLine,
} from 'recharts';
import { ChartCard } from './ChartCard';
import { LoadingSpinner } from './LoadingSpinner';
import { useData } from '../hooks/useData';
import { dataService } from '../services/dataService';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string; unit?: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-xl">
      <p className="text-gray-300 text-sm font-medium mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
          {entry.unit ?? ''}
        </p>
      ))}
    </div>
  );
};

export function InvestmentPanel() {
  const investmentData = useData(() => dataService.getInvestmentVsHeadcount());
  const companyData = useData(() => dataService.getCompanyInvestments());

  if (investmentData.loading || companyData.loading) return <LoadingSpinner />;

  const quarterlyData = investmentData.data ?? [];
  const companies = companyData.data ?? [];

  const latestQ = quarterlyData[quarterlyData.length - 1];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-1">Cumulative AI Investment</p>
          <p className="text-2xl font-bold text-emerald-400">
            ${latestQ?.cumulativeInvestment.toFixed(1)}B
          </p>
          <p className="text-sm text-gray-500 mt-1">since 2022</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-1">Q4 2024 AI Investment</p>
          <p className="text-2xl font-bold text-indigo-400">
            ${latestQ?.aiInvestmentBillions}B
          </p>
          <p className="text-sm text-gray-500 mt-1">single quarter record</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5">
          <p className="text-sm text-gray-400 mb-1">Net Headcount Change (Q4)</p>
          <p className="text-2xl font-bold text-red-400">
            {latestQ?.headcountChangeThousands}K
          </p>
          <p className="text-sm text-gray-500 mt-1">despite record investment</p>
        </div>
      </div>

      {/* Investment vs Headcount Composed Chart */}
      <ChartCard
        title="AI Investment vs Headcount Change"
        subtitle="The great divergence — more money in, fewer people needed"
      >
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={quarterlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="quarter" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <YAxis
              yAxisId="left"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'Investment ($B)', angle: -90, position: 'insideLeft', fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              label={{ value: 'Headcount (K)', angle: 90, position: 'insideRight', fill: '#9ca3af', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
            <ReferenceLine yAxisId="right" y={0} stroke="#4b5563" strokeDasharray="3 3" />
            <Bar yAxisId="left" dataKey="aiInvestmentBillions" name="AI Investment ($B)" fill="#818cf8" radius={[4, 4, 0, 0]} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="headcountChangeThousands"
              name="Headcount Change (K)"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Company-level comparison */}
      <ChartCard
        title="Company AI Investment vs Workforce Impact (2024)"
        subtitle="AI headcount growth vs non-AI headcount decline by company"
      >
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={companies} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis type="category" dataKey="company" tick={{ fill: '#9ca3af', fontSize: 12 }} width={80} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
            <ReferenceLine x={0} stroke="#4b5563" />
            <Bar dataKey="aiHeadcountGrowth" name="AI Roles Added" fill="#22c55e" radius={[0, 4, 4, 0]} />
            <Bar dataKey="nonAiHeadcountGrowth" name="Non-AI Roles Changed" radius={[0, 4, 4, 0]}>
              {companies.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.nonAiHeadcountGrowth >= 0 ? '#22c55e' : '#ef4444'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* AI Acquisitions trend */}
      <ChartCard
        title="AI Acquisitions Per Quarter"
        subtitle="Number of AI-focused acquisitions — the talent and IP grab"
      >
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={quarterlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="quarter" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="aiAcquisitions" name="AI Acquisitions" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
