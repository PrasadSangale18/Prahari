import React, { useEffect, useState } from 'react';
import { Activity, BrainCircuit, ShieldCheck, AlertCircle } from 'lucide-react';
import { getPipelineHealth, PipelineHealth } from '../../services/pipelineHealth';

export const ObservabilityBar: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [health, setHealth] = useState<PipelineHealth>(getPipelineHealth());

  useEffect(() => {
    const id = window.setInterval(() => setHealth(getPipelineHealth()), 1500);
    return () => window.clearInterval(id);
  }, []);

  const validPct = health.inputValid / Math.max(1, health.inputValid + health.inputRejected);

  const cards = [
    {
      label: 'Input health',
      value: `${(validPct * 100).toFixed(1)}% valid`,
      hint: `${health.inputValid.toLocaleString()} ingested`,
      icon: Activity,
      tone: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    },
    {
      label: 'Processing status',
      value: health.status === 'online' ? 'Online' : 'Degraded',
      hint: `${health.lastLatencyMs} ms last inference`,
      icon: BrainCircuit,
      tone: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    },
    {
      label: 'Output confidence',
      value: `${Math.round(health.lastConfidence * 100)}%`,
      hint: 'Last SIF classifier score',
      icon: ShieldCheck,
      tone: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      label: 'Review posture',
      value: health.lastConfidence < 0.85 ? 'Queue open' : 'Auto-accept band',
      hint: 'F2: miss a precursor costs more than a false alarm',
      icon: AlertCircle,
      tone: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    },
  ];

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'lg:grid-cols-4' : 'lg:grid-cols-4'} gap-3`}>
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-3.5 flex items-center gap-3"
          >
            <div className={`p-2.5 rounded-lg border ${c.tone}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{c.label}</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{c.value}</p>
              <p className="text-[10px] text-slate-500 truncate">{c.hint}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
