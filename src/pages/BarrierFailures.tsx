import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockBarrierFailures } from '../data/mockBarrierFailures';
import { api } from '../services/api';
import { BarrierFailureProfile, SafetyReport } from '../types/safety';
import { ReportTable } from '../components/reports/ReportTable';
import { PageHeader } from '../components/common/PageHeader';
import {
  ShieldAlert,
  AlertTriangle,
  Layers,
  ArrowRight,
  TrendingUp,
  Building2,
  Wrench,
  CheckCircle2,
  X,
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';

export const BarrierFailures: React.FC = () => {
  const [selectedBarrier, setSelectedBarrier] = useState<BarrierFailureProfile>(mockBarrierFailures[0]);
  const [allReports, setAllReports] = useState<SafetyReport[]>([]);

  useEffect(() => {
    const fetchReports = async () => {
      const data = await api.getReports();
      setAllReports(data);
    };
    fetchReports();

    const handleUpdate = () => fetchReports();
    window.addEventListener('prahari-reports-updated', handleUpdate);
    return () => window.removeEventListener('prahari-reports-updated', handleUpdate);
  }, []);

  // Find reports matching selected barrier
  const relatedReports = allReports.filter(
    (r) => r.barrierFailure.toLowerCase().includes(selectedBarrier.name.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">

      <PageHeader 
        title="SIF Risk" 
        subtitle="Strategic overview of Serious Injury and Fatality (SIF) precursors. Identify critical barrier failures and systemic exposure patterns across operations."
      />

      {/* SIF Potential Banner */}
      <div className="p-5 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-extrabold text-orange-400">19 SIF-potential observations</h3>
          <p className="text-sm text-orange-400/80 mt-1 font-medium">Need verification, control, and visible ownership before the next shift.</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-white dark:bg-[#080B10] border border-orange-500/20 flex flex-col items-center">
          <span className="text-2xl font-black text-slate-900 dark:text-white">40%</span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">of reports</span>
        </div>
      </div>

      {/* Ranked Barrier Failure Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-end justify-between px-1">
          <h2 className="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Exposure By Rule</h2>
          <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 hidden sm:block">
            Click any barrier card to inspect deep-dive root causes & affected assets
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {mockBarrierFailures.map((barrier) => {
            const isSelected = selectedBarrier.id === barrier.id;
            return (
              <div
                key={barrier.id}
                onClick={() => setSelectedBarrier(barrier)}
                className={`relative p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'bg-orange-50 dark:bg-[#18202C] border-orange-500 shadow-[0_0_20px_rgba(59,130,246,0.25)]'
                    : 'bg-white dark:bg-[#11161D] border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-dark-cardHover'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-black font-mono text-slate-500">
                    {barrier.rank < 10 ? `0${barrier.rank}` : barrier.rank}
                  </span>
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                      barrier.sifCorrelation >= 70
                        ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                        : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {barrier.sifCorrelation}% SIF
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1 line-clamp-1">
                  {barrier.name}
                </h4>

                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span className="text-slate-900 dark:text-white font-bold">{barrier.occurrences}</span> occurrences
                </div>

                {isSelected && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-orange-500 rounded-t-full" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Barrier Deep Dive Section */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-card space-y-6">
        {/* Title Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-dark-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                RANK #{selectedBarrier.rank} CRITICAL BARRIER
              </span>
              <span className="text-xs font-semibold text-slate-500">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{selectedBarrier.riskCategory}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
              {selectedBarrier.name}
            </h3>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Total Occurrences</span>
              <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">
                {selectedBarrier.occurrences}
              </span>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">SIF Correlation</span>
              <span className="text-2xl font-black font-mono text-red-400">
                {selectedBarrier.sifCorrelation}%
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column Intel: Trend Chart + Affected Assets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Trend Over Time (7 cols) */}
          <div className="lg:col-span-7 p-4 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-orange-400" />
                Occurrence Trend (Last 6 Months)
              </h4>
              <span className="text-xs font-mono text-slate-500">Monthly Incident Logs</span>
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selectedBarrier.trend} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E2837" />
                  <XAxis dataKey="month" stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} />
                  <YAxis stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0A0E14', borderColor: '#1E2837', borderRadius: '8px', color: '#FFF' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    dot={{ fill: '#3B82F6', r: 4 }}
                    activeDot={{ r: 6, fill: '#60A5FA' }}
                    name="Defect Incidents"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Affected Sites & Associated Activities (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-amber-400" />
                Most Affected Oil India Assets
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedBarrier.affectedSites.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-800 dark:text-slate-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-purple-400" />
                Associated Operational Tasks
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedBarrier.associatedActivities.map((act, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-800 dark:text-slate-200"
                  >
                    {act}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Root Causes & Prescriptive Intervention */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Identified Root Causes (AI Synthesis)
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {selectedBarrier.rootCauses.map((rc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{rc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Prescriptive Recommended Intervention
            </h4>
            <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              {selectedBarrier.recommendedIntervention}
            </p>
          </div>
        </div>

     
      {/* Review Queue (Table) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Related Near-Miss / Unsafe-Act Records ({relatedReports.length})
            </h4>
            <span className="text-xs text-slate-500">Click row for full explainable AI drawer</span>
          </div>

          <ReportTable reports={relatedReports} maxRows={5} />
        </div>
      </div>
    </motion.div>
  );
};

