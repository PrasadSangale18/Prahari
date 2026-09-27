import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { api } from '../services/api';
import { SafetyReport } from '../types/safety';
import { useSafety } from '../context/SafetyContext';
import { CheckCircle2, RotateCcw, ShieldAlert } from 'lucide-react';

export const ReviewQueue: React.FC = () => {
  const { addToast, refreshTrigger, triggerRefresh } = useSafety();
  const [queue, setQueue] = useState<SafetyReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const all = await api.getReports();
      setQueue(all.filter((r) => r.confidence < 0.85 && r.status !== 'Closed').slice(0, 40));
      setLoading(false);
    };
    load();
  }, [refreshTrigger]);

  const decide = async (id: string, asSif: boolean) => {
    await api.updateReportAction(
      id,
      asSif
        ? 'HSE review confirmed SIF-potential precursor. Intervention assigned.'
        : 'HSE review overrode to Non-SIF. Logged for model feedback / weak-label refresh.'
    );
    addToast('Review recorded', asSif ? 'Confirmed SIF-potential.' : 'Overridden to Non-SIF.', 'success');
    triggerRefresh();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Human Review Queue"
        subtitle="Low-confidence classifications are held for HSE confirmation so a missed precursor is less likely than a false alarm (F2-oriented triage)."
      />

      {loading ? (
        <div className="text-sm text-slate-500">Loading review queue…</div>
      ) : queue.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-[#11161D] p-8 text-center text-sm text-slate-500">
          No low-confidence items right now. The engine is auto-accepting high-confidence scores.
        </div>
      ) : (
        <div className="space-y-3">
          {queue.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-slate-200 dark:border-dark-border bg-white dark:bg-[#11161D] p-4 flex flex-col lg:flex-row gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{r.reportId}</span>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/20">
                    {Math.round(r.confidence * 100)}% confidence
                  </span>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {r.lifeSavingRule}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{r.rawText}</p>
                <p className="text-[11px] text-slate-500 mt-2">
                  {r.site} · {r.activity} · AI said {r.classification}
                </p>
              </div>
              <div className="flex lg:flex-col gap-2 shrink-0">
                <button
                  onClick={() => decide(r.id, true)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                >
                  <ShieldAlert className="w-4 h-4" /> Confirm SIF
                </button>
                <button
                  onClick={() => decide(r.id, false)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  <RotateCcw className="w-4 h-4" /> Override Non-SIF
                </button>
                <button
                  onClick={() => decide(r.id, r.classification === 'SIF-Potential')}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  <CheckCircle2 className="w-4 h-4" /> Accept AI
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
