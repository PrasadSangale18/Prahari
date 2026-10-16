import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { mockReports } from '../data/mockReports';
import { SafetyReport, DashboardStats } from '../types/safety';
import { ReportTable } from '../components/reports/ReportTable';
import { MetricCard } from '../components/common/MetricCard';
import {
  Search,
  Filter,
  Download,
  Building2,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FileSpreadsheet,
  FileText,
  Layers,
  Flame,
  AlertTriangle,
  AlertCircle,
  ShieldCheck,
  XCircle
} from 'lucide-react';
import { useSafety } from '../context/SafetyContext';
import { PageHeader } from '../components/common/PageHeader';

export const Reports: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToast, refreshTrigger } = useSafety();

  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [filterClass, setFilterClass] = useState(searchParams.get('class') || 'All');
  const [selectedSite, setSelectedSite] = useState('All Sites');
  const [selectedRule, setSelectedRule] = useState(searchParams.get('rule') || 'All Rules');

  useEffect(() => {
    const fetchFiltered = async () => {
      setLoading(true);
      const [statsData, data] = await Promise.all([
        api.getDashboardStats(),
        api.getReports({
          search,
          classification: filterClass,
          site: selectedSite,
          rule: selectedRule
        })
      ]);
      setStats(statsData);
      setReports(data);
      setLoading(false);
    };

    fetchFiltered();

    const handleUpdate = () => {
      fetchFiltered();
    };
    window.addEventListener('prahari-reports-updated', handleUpdate);
    return () => {
      window.removeEventListener('prahari-reports-updated', handleUpdate);
    };
  }, [search, filterClass, selectedSite, selectedRule, refreshTrigger]);

  // Sync search with URL search param
  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null && q !== search) {
      setSearch(q);
    }
    const r = searchParams.get('rule');
    if (r !== null && r !== selectedRule) {
      setSelectedRule(r);
    }
  }, [searchParams]);

  const handleExportCSV = () => {
    if (reports.length === 0) {
      addToast('Export Failed', 'No reports match the current filters.', 'warning');
      return;
    }
    
    // Quick CSV generation for prototype
    const headers = ['Report ID', 'Status', 'Site', 'Activity', 'SIF Classification', 'Life-Saving Rule', 'Barrier Failure', 'Date', 'Reporter'];
    const csvRows = [
      headers.join(','),
      ...reports.map(r => 
        [r.reportId, r.status, r.site, `"${r.activity}"`, r.classification, r.lifeSavingRule, r.barrierFailure, r.date, r.reportedBy].join(',')
      )
    ];
    
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `OIL_Safety_Reports_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('Reports Exported', `Exported ${reports.length} safety records to CSV.`, 'info');
  };

  const siteOptions = [
    'All Sites',
    'Duliajan',
    'Digboi',
    'Moran',
    'Naharkatiya',
    'Jorhat',
    'Bagjan',
    'Kumchai',
    'Kusijan',
    'Shalmari',
    'Borbil'
  ];

  const ruleOptions = [
    'All Rules',
    'Confined Space',
    'Bypass Safety Controls',
    'Energy Isolation (LOTO)',
    'Hot Work',
    'Line of Fire',
    'Safe Mechanical Lifting',
    'Driving',
    'Working at Height',
    'Work Authorization'
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">
      
      <PageHeader 
        title="Safety Reports" 
        subtitle="Centralized repository of all field observations and near-misses. Monitor investigation status, track corrective actions, and export critical SIF data."
      />

      {/* Top KPI Metric Cards Strip - Identical to Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          loading={loading}
          title="SIF Potential"
          value={stats?.sifPotential ?? 28}
          trend={stats?.sifTrend ?? '+12.5%'}
          icon={AlertTriangle}
          colorScheme="red"
          subtitle="Precursors with fatal potential"
          onClick={() => setFilterClass(filterClass === 'SIF-Potential' ? 'All' : 'SIF-Potential')}
        />

        <MetricCard
          loading={loading}
          title="Non-SIF"
          value={stats?.nonSif ?? 318}
          trend={stats?.nonSifTrend ?? '-4.3%'}
          icon={ShieldCheck}
          colorScheme="green"
          subtitle="Low-energy safe observations"
          onClick={() => setFilterClass(filterClass === 'Non-SIF' ? 'All' : 'Non-SIF')}
        />

        <MetricCard
          loading={loading}
          title="Total Reports"
          value={stats?.totalReports ?? 433}
          trend={stats?.totalTrend ?? '+15.7%'}
          icon={FileText}
          colorScheme="blue"
          subtitle="Processed by Safety-NLP engine"
          onClick={() => {
            setFilterClass('All');
            setSelectedSite('All Sites');
            setSelectedRule('All Rules');
            setSearch('');
          }}
        />
      </div>

      {/* Control Effectiveness Widget */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Control Effectiveness
          </span>
          <span className="text-[10px] text-slate-500 font-mono">Corrective actions</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white dark:bg-[#11161D] border border-orange-500/10">
             <div className="text-2xl font-extrabold text-orange-400">
               {reports.filter(r => r.status === 'Open').length}
             </div>
             <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">Open Now</div>
             <div className="text-xs text-slate-400 mt-0.5">Priority control actions</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-[#11161D] border border-emerald-500/10">
             <div className="text-2xl font-extrabold text-emerald-400">
               {reports.filter(r => r.status === 'Mitigated' || r.status === 'Closed').length}
             </div>
             <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">Closed / Mitigated</div>
             <div className="text-xs text-slate-400 mt-0.5">Verified locally</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border flex flex-col justify-center">
             <div className="text-sm text-slate-400 font-medium mb-1">Overall closure rate</div>
             <div className="text-3xl font-black text-slate-900 dark:text-white">
               {(() => {
                 const total = reports.length;
                 if (total === 0) return '100%';
                 const totalClosed = reports.filter(r => r.status === 'Mitigated' || r.status === 'Closed').length;
                 return `${Math.round((totalClosed / total) * 100)}%`;
               })()}
             </div>
          </div>
        </div>
      </div>

        {/* Search & Multi-Filter Bar */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-4 shadow-card space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search report ID, site, activity, narrative text, barrier failure…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border focus:border-orange-500 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-all font-sans"
            />
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            {/* Site Select */}
            <div className="flex-1 md:w-56">
              <select
                value={selectedSite}
                onChange={(e) => setSelectedSite(e.target.value)}
                className="w-full bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border focus:border-orange-500 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-orange-500/50"
              >
                {siteOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* LSR Select */}
            <div className="flex-1 md:w-56">
              <select
                value={selectedRule}
                onChange={(e) => setSelectedRule(e.target.value)}
                className="w-full bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border focus:border-orange-500 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-orange-500/50"
              >
                {ruleOptions.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Classification Filter Chips */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pt-4 mt-2 border-t border-slate-200 dark:border-dark-border/60">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" />
              Risk Classification
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'All', icon: Layers, active: 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20', default: 'text-blue-600/70 dark:text-blue-400/70 border-slate-200 dark:border-dark-border hover:bg-blue-50 dark:hover:bg-blue-500/10' },
                { label: 'SIF Potential', icon: Flame, active: 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20', default: 'text-red-600/70 dark:text-red-400/70 border-slate-200 dark:border-dark-border hover:bg-red-50 dark:hover:bg-red-500/10' },
                { label: 'Non-SIF', icon: ShieldCheck, active: 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20', default: 'text-emerald-600/70 dark:text-emerald-400/70 border-slate-200 dark:border-dark-border hover:bg-emerald-50 dark:hover:bg-emerald-500/10' },
              ].map((btn) => {
                const Icon = btn.icon;
                return (
                  <button
                    key={btn.label}
                    onClick={() => setFilterClass(btn.label)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 ${
                      filterClass === btn.label ? btn.active : 'bg-white dark:bg-[#0D1117] ' + btn.default
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {(search || filterClass !== 'All' || selectedSite !== 'All Sites' || selectedRule !== 'All Rules') && (
              <button
                onClick={() => {
                  setSearch('');
                  setFilterClass('All');
                  setSelectedSite('All Sites');
                  setSelectedRule('All Rules');
                }}
                className="whitespace-nowrap text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 flex items-center gap-1 transition-colors"
              >
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                Reset Filters
              </button>
            )}
            
            <button
              onClick={handleExportCSV}
              className="w-full md:w-auto whitespace-nowrap px-4 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 dark:bg-orange-500/10 dark:hover:bg-orange-500/20 border border-orange-200 dark:border-orange-500/30 text-xs font-semibold text-orange-700 dark:text-orange-400 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Export ({reports.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reports Table Container */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card space-y-4">
        <ReportTable 
          reports={reports}
          onDelete={async (id) => {
            const success = await api.deleteReport(id);
            if (success) {
              setReports(reports.filter(r => r.id !== id));
              addToast('Report Deleted', `Report ID ${id} was permanently removed.`, 'success');
            }
          }}
          onComplete={async (id) => {
            const success = await api.completeReport(id);
            if (success) {
              setReports(reports.map(r => r.id === id ? { ...r, status: 'Closed' } : r));
              addToast('Report Closed', `Report ID ${id} successfully marked as closed.`, 'success');
            }
          }}
        />
      </div>
    </motion.div>
  );
};


