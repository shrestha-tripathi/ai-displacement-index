/**
 * MetricCard - A reusable summary metric card component.
 * Displays a single KPI with trend indicator and icon.
 */

import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: ReactNode;
  /** Whether "up" is positive (green) or negative (red) */
  invertTrend?: boolean;
}

export function MetricCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  invertTrend = false,
}: MetricCardProps) {
  const getTrendColor = () => {
    if (!trend || trend === 'neutral') return 'text-gray-400';
    const isPositive = invertTrend ? trend === 'down' : trend === 'up';
    return isPositive ? 'text-emerald-400' : 'text-red-400';
  };

  const getTrendIcon = () => {
    if (!trend || trend === 'neutral') return <Minus className="w-4 h-4" />;
    return trend === 'up' ? (
      <TrendingUp className="w-4 h-4" />
    ) : (
      <TrendingDown className="w-4 h-4" />
    );
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-5 card-hover">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">
          {title}
        </p>
        {icon && (
          <div className="text-indigo-400 opacity-70">{icon}</div>
        )}
      </div>

      <p className="text-3xl font-bold text-white mb-1">{value}</p>

      <div className="flex items-center gap-2">
        {trend && (
          <span className={`flex items-center gap-1 text-sm font-medium ${getTrendColor()}`}>
            {getTrendIcon()}
            {trendValue}
          </span>
        )}
        {subtitle && (
          <span className="text-sm text-gray-500">{subtitle}</span>
        )}
      </div>
    </div>
  );
}
