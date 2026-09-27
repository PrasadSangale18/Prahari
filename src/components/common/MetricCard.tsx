import React from 'react';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';
import { Skeleton } from './Skeleton';

interface MetricCardProps {
  title: string;
  value: string | number;
  trend: string;
  trendPositive?: boolean; // true means "good" direction or increase
  icon: LucideIcon;
  colorScheme: 'red' | 'amber' | 'green' | 'blue' | 'purple';
  subtitle?: string;
  trendLabel?: string;
  onClick?: () => void;
  loading?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  trend,
  icon: Icon,
  colorScheme,
  subtitle,
  trendLabel,
  onClick,
  loading = false
}) => {
  const isUp = trend.startsWith('+');

  const themeStyles = {
    red: {
      border: 'border-red-500/20 hover:border-red-500/40',
      iconBg: 'bg-red-500/10 text-red-400',
      glow: 'hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]',
      valueColor: 'text-red-400',
    },
    amber: {
      border: 'border-amber-500/20 hover:border-amber-500/40',
      iconBg: 'bg-amber-500/10 text-amber-400',
      glow: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]',
      valueColor: 'text-amber-400',
    },
    green: {
      border: 'border-emerald-500/20 hover:border-emerald-500/40',
      iconBg: 'bg-emerald-500/10 text-emerald-400',
      glow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]',
      valueColor: 'text-emerald-400',
    },
    blue: {
      border: 'border-blue-500/20 hover:border-blue-500/40',
      iconBg: 'bg-blue-500/10 text-blue-400',
      glow: 'hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]',
      valueColor: 'text-blue-400',
    },
    purple: {
      border: 'border-purple-500/20 hover:border-purple-500/40',
      iconBg: 'bg-purple-500/10 text-purple-400',
      glow: 'hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]',
      valueColor: 'text-purple-400',
    }
  }[colorScheme];

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      className={`relative w-full text-left bg-white dark:bg-[#11161D] border rounded-xl p-5 transition-all duration-200 ${themeStyles.border} ${themeStyles.glow} ${onClick ? 'cursor-pointer hover:-translate-y-1' : ''}`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </span>
        <div className={`p-2 rounded-lg ${themeStyles.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
        <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {loading ? <Skeleton className="w-16 h-8" /> : value}
        </div>
        
        <div className="flex items-center gap-2">
          {loading ? (
            <Skeleton className="w-16 h-5 rounded-lg" />
          ) : trend && (
            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-lg border ${trend.startsWith('+') ? 'bg-red-500/10 text-red-500 border-red-500/20' : trend.startsWith('-') ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-slate-100 dark:bg-dark-cardHover text-slate-600 dark:text-slate-400 border-slate-200 dark:border-dark-border'} shrink-0 whitespace-nowrap`}>
              {trend.startsWith('+') && <TrendingUp className="w-3.5 h-3.5 shrink-0" />}
              {trend.startsWith('-') && <TrendingDown className="w-3.5 h-3.5 shrink-0" />}
              <span>{trend}</span>
            </div>
          )}
          {trendLabel && !loading && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{trendLabel}</span>
          )}
        </div>
      </div>

      {subtitle && (
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {subtitle}
        </div>
      )}
    </Component>
  );
};
