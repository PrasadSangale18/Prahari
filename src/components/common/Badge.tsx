import React from 'react';
import { SIFClassification, RiskLevel } from '../../types/safety';

interface BadgeProps {
  type?: 'classification' | 'risk' | 'lsr' | 'barrier' | 'neutral';
  value: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type = 'neutral', value, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'px-1.5 py-0.5 text-[10px] font-medium leading-none text-center',
    md: 'px-2 py-0.5 text-[10px] font-semibold tracking-wide text-center',
    lg: 'px-3 py-1 text-xs font-semibold text-center'
  }[size];

  // Classification styling
  if (type === 'classification' || value === 'SIF-Potential' || value === 'Non-SIF') {
    if (value === 'SIF-Potential' || value === 'SIF Potential') {
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-md bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30 ${sizeClasses} ${className}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
          SIF Potential
        </span>
      );
    }
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 ${sizeClasses} ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
        Non-SIF
      </span>
    );
  }

  // Risk styling
  if (type === 'risk' || value === 'Critical' || value === 'High' || value === 'Medium' || value === 'Low' || value === 'HIGH' || value === 'MEDIUM' || value === 'LOW') {
    const v = value.toUpperCase();
    if (v === 'CRITICAL') {
      return (
        <span className={`inline-flex items-center rounded-md bg-rose-600/15 text-rose-600 dark:text-rose-400 border border-rose-500/40 ${sizeClasses} ${className}`}>
          Critical
        </span>
      );
    }
    if (v === 'HIGH') {
      return (
        <span className={`inline-flex items-center rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 ${sizeClasses} ${className}`}>
          High Risk
        </span>
      );
    }
    if (v === 'MEDIUM') {
      return (
        <span className={`inline-flex items-center rounded-md bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border border-yellow-500/30 ${sizeClasses} ${className}`}>
          Medium Risk
        </span>
      );
    }
    return (
      <span className={`inline-flex items-center rounded-md bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30 ${sizeClasses} ${className}`}>
        Low Risk
      </span>
    );
  }

  // Life-Saving Rule styling
  if (type === 'lsr') {
    return (
      <span className={`inline-flex items-center gap-1 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/30 ${sizeClasses} ${className}`}>
        <span className="text-purple-500 dark:text-purple-400 font-bold">●</span>
        {value}
      </span>
    );
  }

  // Barrier Failure styling
  if (type === 'barrier') {
    return (
      <span className={`inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 ${sizeClasses} ${className}`}>
        {value}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center rounded-md bg-slate-100 dark:bg-dark-cardHover text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-dark-border ${sizeClasses} ${className}`}>
      {value}
    </span>
  );
};
