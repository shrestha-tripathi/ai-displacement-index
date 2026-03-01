/**
 * OverviewPanel - Main dashboard view with key metrics and summary charts.
 * Shows the "big picture" of AI displacement trends.
 */

import {
  Users,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Briefcase,
  Skull,
  BarChart3,
  Ghost,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell,
} from 'recharts';
import { MetricCard } from './MetricCard';
import { ChartCard } from './ChartCard';
import { LoadingSpinner } from './LoadingSpinner';
import { useData } from '../hooks/useData';
import { dataService } from '../services/dataService';

/* Custom dark tooltip for Recharts */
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

export function OverviewPanel() {
  const summary = useData(() => dataService.getDashboardSummary());
  const ghostGDP = useData(() => dataService.getGhostGDPData());
  const riskByRole = useData(() => dataService.getDisplacementRiskByRole());
  const sectorData = useData(() => dataService.getSectorImpact());

  if (summary.loading || ghostGDP.loading || riskByRole.loading || sectorData.loading) {
    return <LoadingSpinner />;
  }

  const s = summary.data!;

  // Sort roles by risk for the bar chart
  const sortedRoles = [...(riskByRole.data ?? [])].sort((a, b) => b.currentRisk - a.currentRisk);

  // Color by risk level
  const getRiskColor = (risk: number) => {
    if (risk >= 80) return '#ef4444';
    if (risk >= 60) return '#f97316';
    if (risk >= 40) return '#eab308';
    return '#22c55e';
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Tech Layoffs (2024)"
          value={s.totalTechLayoffs2024.toLocaleString()}
          trend="up"
          trendValue={`${s.aiRelatedLayoffPercentage}% AI-related`}
          invertTrend
          icon={<Skull className="w-5 h-5" />}
        />
        <MetricCard
          title="AI Job Growth (YoY)"
          value={`+${s.aiJobPostingGrowthYoY}%`}
          trend="up"
          trendValue="vs traditional roles"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <MetricCard
          title="AI Investment (2024)"
          value={`$${s.totalAIInvestment2024Billions}B`}
          trend="up"
          trendValue="record high"
          icon={<DollarSign className="w-5 h-5" />}
        />
        <MetricCard
          title="Ghost GDP Gap"
          value={`${s.ghostGDPGapPercent}%`}
          subtitle="productivity without jobs"
          trend="up"
          trendValue="widening"
          invertTrend
          icon={<Ghost className="w-5 h-5" />}
        />
      </div>

      {/* Second Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Avg Displacement Risk"
          value={`${s.averageDisplacementRisk}%`}
          trend="up"
          trendValue="rising"
          invertTrend
          icon={<AlertTriangle className="w-5 h-5" />}
        />
        <MetricCard
          title="Highest Risk Role"
          value={s.topRiskRole}
          subtitle="92% displacement risk"
          icon={<Users className="w-5 h-5" />}
        />
        <MetricCard
          title="Traditional SDE Jobs"
          value={`${s.traditionalJobPostingDeclineYoY}%`}
          trend="down"
          trendValue="year over year"
          invertTrend
          icon={<Briefcase className="w-5 h-5" />}
        />
        <MetricCard
          title="Companies Citing AI"
          value="70%"
          subtitle="of layoff announcements"
          trend="up"
          trendValue="in earnings calls"
          invertTrend
          icon={<BarChart3 className="w-5 h-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ghost GDP Chart */}
        <ChartCard
          title="Ghost GDP Gap"
          subtitle="AI productivity gains vs employment growth — the widening disconnect"
        >
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={ghostGDP.data ?? []}>
              <defs>
                <linearGradient id="gradGhost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradEmployment" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="quarter" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="aiProductivityGrowthPercent"
                name="AI Productivity Growth"
                stroke="#818cf8"
                fill="url(#gradGhost)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="employmentGrowthPercent"
                name="Employment Growth"
                stroke="#ef4444"
                fill="url(#gradEmployment)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Displacement Risk by Role */}
        <ChartCard
          title="Displacement Risk by Role"
          subtitle="Current AI displacement risk score (0-100)"
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={sortedRoles} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="role"
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                width={140}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="currentRisk" name="Risk Score" radius={[0, 4, 4, 0]}>
                {sortedRoles.map((entry, index) => (
                  <Cell key={index} fill={getRiskColor(entry.currentRisk)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Sector Impact Table */}
      <ChartCard
        title="Sector Impact Analysis"
        subtitle="Net job impact by sector — layoffs vs AI jobs created"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Sector</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Displacement Score</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">AI Adoption</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Layoffs (12mo)</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">AI Jobs Created</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Net Impact</th>
              </tr>
            </thead>
            <tbody>
              {(sectorData.data ?? []).map((sector) => (
                <tr key={sector.sector} className="border-b border-gray-800 hover:bg-gray-700/30 transition-colors">
                  <td className="py-3 px-4 text-white font-medium">{sector.sector}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`font-mono ${sector.displacementScore >= 60 ? 'text-red-400' : sector.displacementScore >= 40 ? 'text-yellow-400' : 'text-emerald-400'}`}>
                      {sector.displacementScore}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-gray-300">{sector.aiAdoptionRate}%</td>
                  <td className="py-3 px-4 text-right text-red-400">-{sector.layoffsLast12Months.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-emerald-400">+{sector.aiJobsCreated.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`font-semibold ${sector.netImpact >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {sector.netImpact >= 0 ? '+' : ''}{sector.netImpact.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}
