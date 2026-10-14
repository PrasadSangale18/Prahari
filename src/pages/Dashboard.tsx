import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MetricCard } from '../components/common/MetricCard';
import { ReportTable } from '../components/reports/ReportTable';
import { api } from '../services/api';
import { SafetyReport, DashboardStats } from '../types/safety';
import {
  AlertOctagon,
  QrCode,
  Users,
  FileCheck,
  AlertTriangle,
  ShieldCheck,
  FileText,
  Calendar,
  Layers,
  BarChart3,
  PieChart as PieIcon,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  BrainCircuit,
  Activity,
  CheckCircle2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSafety } from '../context/SafetyContext';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { addToast, user } = useSafety();
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | 'custom'>('30d');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      const [statsData, reportsData] = await Promise.all([
        api.getDashboardStats(timeframe),
        api.getReports({ classification: 'High Risk' })
      ]);
      setStats(statsData);
      setReports(reportsData);
      setLoading(false);
    };

    loadDashboardData();
  }, [timeframe]);

  // Site vs Reports - Grouped bars showing SIF Potential and Non-SIF per site
  const siteDensityData = [
    { name: 'Duliajan', sif: 42, nonSif: 98 },
    { name: 'Digboi', sif: 31, nonSif: 74 },
    { name: 'Moran', sif: 24, nonSif: 61 },
    { name: 'Naharkatiya', sif: 18, nonSif: 52 },
    { name: 'Jorhat', sif: 13, nonSif: 27 },
  ];

  // SIF Risk Distribution (Recharts Donut) - Synchronized with dynamic stats
  const riskDistributionData = [
    { name: 'SIF Potential', value: stats?.sifPotential ?? 25, color: '#EF4444' },
    { name: 'Non-SIF', value: stats?.nonSif ?? 312, color: '#10B981' },
  ];

  // Life-Saving Rule Breakdown
  const lsrDistributionData = [
    { name: 'Energy Isolation (LOTO)', value: 127, color: '#EF4444' },
    { name: 'Hot Work', value: 94, color: '#F59E0B' },
    { name: 'Work Authorization', value: 71, color: '#8B5CF6' },
    { name: 'Confined Space', value: 53, color: '#EC4899' },
    { name: 'Safe Mechanical Lifting', value: 38, color: '#3B82F6' },
    { name: 'Working at Height', value: 29, color: '#10B981' },
    { name: 'Line of Fire', value: 24, color: '#06B6D4' },
    { name: 'Bypass Safety Controls', value: 19, color: '#F43F5E' },
    { name: 'Driving', value: 15, color: '#A855F7' },
  ];

  // Top Recurring Barrier Failures (Recharts Horizontal Bar)
  const barrierFailuresData = [
    { name: 'LOTO Not Applied', count: 127, fill: '#EF4444' },
    { name: 'No Fire Watch', count: 94, fill: '#F59E0B' },
    { name: 'Expired Permit', count: 71, fill: '#8B5CF6' },
    { name: 'Gas Test Missing', count: 53, fill: '#EC4899' },
    { name: 'PPE Failure', count: 38, fill: '#3B82F6' },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const displayName = user?.name ? user?.name.split(' ')[0] : 'Dr. Phukan';

  const [isToolboxModalOpen, setIsToolboxModalOpen] = useState(false);
  const [toolboxTalk, setToolboxTalk] = useState<any>(null);
  const [isGeneratingTalk, setIsGeneratingTalk] = useState(false);
  const [toolboxMode, setToolboxMode] = useState<'view' | 'send'>('view');

  const generateToolboxTalk = async () => {
    setIsToolboxModalOpen(true);
    setIsGeneratingTalk(true);
    setToolboxMode('view');
    setToolboxTalk(null);

    try {
      // Simulate API latency
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockTalk = {
        title: "Focus on Fall Hazards & LOTO",
        duration: "3 mins",
        speech: "Good morning team. Before we begin today's shift, I want to highlight two critical trends from yesterday's SIF-precursor analysis.\n\nFirst, we intercepted multiple fall-hazard near-misses at the Duliajan site involving improper barricading. Anyone working at height today must physically verify dual-guardrails are in place before stepping onto a platform.\n\nSecond, the NLP engine flagged a bypassed Energy Isolation (LOTO) event at Digboi. This is a critical life-saving rule. Zero energy verification is mandatory—not optional. Do not proceed with maintenance if you cannot verify the lock is secure.\n\nLet's keep our eyes open, look out for each other, and ensure everyone goes home safely today. Any questions"
      };
      
      setToolboxTalk(mockTalk);
    } catch (e) {
      console.error(e);
      setToolboxTalk({ title: 'Error', speech: 'Failed to generate Toolbox Talk. Please check API key.', duration: '0 mins' });
    } finally {
      setIsGeneratingTalk(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">
      
      {/* Command Center Greeting & Toolbox Button */}
      <div className="mb-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Hello, {user?.name || 'Prasad Sangale'}.
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed max-w-4xl">
            Prahari AI Intelligence is online. Continuously analyzing Oil India Limited's Unsafe-Act, Unsafe-Condition, and Near-Miss reports to intercept Serious Injury & Fatality (SIF) precursors.
          </p>
        </div>
        <button 
          onClick={generateToolboxTalk}
          className="flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all group"
        >
          <BrainCircuit className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Generate AI Toolbox Talk
        </button>
      </div>

      {/* Toolbox Talk Modal */}
      {isToolboxModalOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">AI Toolbox Talk Generator</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Morning Safety Briefing</p>
                </div>
              </div>
              <button onClick={() => setIsToolboxModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                {isGeneratingTalk ? (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-500 space-y-4">
                    <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin"></div>
                    <p className="text-sm font-bold animate-pulse">Prahari AI is analyzing yesterday's SIF precursors...</p>
                  </div>
                ) : toolboxTalk ? (
                  <div className="space-y-6 animate-in slide-in-from-bottom-4">
                    
                    {toolboxMode === 'view' ? (
                      <>
                        <div className="flex items-center justify-between">
                          <h2 className="text-2xl font-black text-slate-900 dark:text-white">{toolboxTalk.title}</h2>
                          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold font-mono text-xs rounded-full border border-emerald-500/20">{toolboxTalk.duration}</span>
                        </div>
                        <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 whitespace-pre-wrap">
                          {toolboxTalk.speech}
                        </div>
                        <div className="pt-6 border-t border-slate-200 dark:border-dark-border flex justify-end gap-3">
                          <button onClick={() => setToolboxMode('send')} className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-bold rounded-xl shadow-lg transition-transform hover:-translate-y-0.5">
                            <QrCode className="w-5 h-5" />
                            Deliver to Crew & Collect Acknowledgement
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          {/* QR Code Column */}
                          <div className="flex-shrink-0 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-[#0A0E14] border border-slate-200 dark:border-slate-800 rounded-xl">
                            <div className="w-48 h-48 bg-white p-2 rounded-xl shadow-sm mb-4 relative flex items-center justify-center">
                              {/* Mock QR Code Pattern */}
                              <div className="grid grid-cols-6 grid-rows-6 gap-1 w-full h-full opacity-80">
                                {Array.from({length: 36}).map((_, i) => (
                                  <div key={i} className={`bg-slate-900 rounded-sm ${Math.random() > 0.4 ? 'opacity-100' : 'opacity-0'}`}></div>
                                ))}
                                <div className="absolute top-2 left-2 w-10 h-10 border-4 border-slate-900 rounded"></div>
                                <div className="absolute top-2 right-2 w-10 h-10 border-4 border-slate-900 rounded"></div>
                                <div className="absolute bottom-2 left-2 w-10 h-10 border-4 border-slate-900 rounded"></div>
                              </div>
                            </div>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Scan to Acknowledge</p>
                            <p className="text-xs text-slate-500 mt-1 text-center">Crew must scan this QR with their Prahari Mobile App.</p>
                          </div>
                          
                          {/* Status Column */}
                          <div className="flex-1 space-y-4">
                            <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                              <h4 className="text-sm font-bold text-orange-600 dark:text-orange-400 mb-2 flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                Live Acknowledgement Status
                              </h4>
                              <div className="flex items-end gap-2 mb-2">
                                <span className="text-3xl font-black text-slate-900 dark:text-white">12</span>
                                <span className="text-sm font-medium text-slate-500 mb-1">/ 15 Crew Briefed</span>
                              </div>
                              <div className="w-full bg-orange-500/20 rounded-full h-2">
                                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                              </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-[#0A0E14] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Missing Acknowledgements</h4>
                              <ul className="space-y-2">
                                {['Ramesh Kumar (Rigger)', 'Sanjay Bora (Mechanic)', 'Dilip Das (Contractor)'].map(name => (
                                  <li key={name} className="flex items-center justify-between text-sm">
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">{name}</span>
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/10 text-red-500 border border-red-500/20 uppercase tracking-wider">Unverified</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex gap-3 items-start">
                              <FileCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                              <div>
                                <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Comprehension Question Active</h4>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Crew must correctly answer: <span className="italic font-medium text-slate-800 dark:text-slate-200">"What is mandatory before stepping onto a platform today"</span> to complete sign-off.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="pt-4 border-t border-slate-200 dark:border-dark-border flex justify-between items-center">
                          <button onClick={() => setToolboxMode('view')} className="text-sm font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                            Back to Talk Text
                          </button>
                          <button onClick={() => setIsToolboxModalOpen(false)} className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">
                            Complete Briefing
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                ) : null}
              </div>

            </div>
          </div>
        , document.body)}

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard loading={loading}
          title="SIF Potential"
          value={stats?.sifPotential ?? 25}
          trend={stats?.sifTrend ?? '+12.5%'}
          icon={AlertOctagon}
          colorScheme="red"
          subtitle="Precursors with fatal potential"
          onClick={() => navigate('/reports?class=SIF Potential')}
        />

        <MetricCard loading={loading}
          title="Non-SIF"
          value={stats?.nonSif ?? 312}
          trend={stats?.nonSifTrend ?? '-4.3%'}
          icon={ShieldCheck}
          colorScheme="green"
          subtitle="Low-energy safe observations"
          onClick={() => navigate('/reports?class=Non-SIF')}
        />

        <MetricCard loading={loading}
          title="Total Reports"
          value={stats?.totalReports ?? 424}
          trend={stats?.totalTrend ?? '+15.7%'}
          icon={FileText}
          colorScheme="blue"
          subtitle="Processed by Safety-NLP engine"
          onClick={() => navigate('/reports')}
        />
      </div>

            {/* Primary Analytics Grid: Site Density & Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-orange-400" />
                SIF PRECURSOR DENSITY BY SITE
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                SIF Potential vs Non-SIF reports per operating asset
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-red-500 inline-block"></span>SIF Potential</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block"></span>Non-SIF</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={siteDensityData}
                margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
              >
                <XAxis
                  type="number"
                  stroke="#475569"
                  tick={{ fill: 'currentColor', fontSize: 11 }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#475569"
                  tick={{ fill: 'currentColor', fontSize: 11, fontWeight: 500 }}
                  width={140}
                />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
                <Bar dataKey="sif" name="SIF Potential" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={10} />
                <Bar dataKey="nonSif" name="Non-SIF" fill="#10B981" radius={[0, 4, 4, 0]} barSize={10} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SIF Risk Distribution (Donut Chart) */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-1">
              <PieIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              SIF Risk Distribution
            </h3>
            <p className="text-xs text-slate-500">
              Multi-tier classification across active reports
            </p>
          </div>

          <div className="h-48 w-full relative my-2">
            {/* Center Donut Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">{stats?.totalReports ?? 424}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">Reports</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  stroke="none"
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell stroke="transparent" key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any, name: any) => [`${val} Reports`, name]}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-x-2 gap-y-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            {riskDistributionData.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-400 whitespace-normal leading-tight">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white shrink-0">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Recurring Barrier Failures */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                Top Recurring Barrier Failures
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold font-mono">
                CRITICAL CONTROL DEFECTS
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Control failures with the highest frequency and SIF correlation across Oil India assets
            </p>
          </div>

          <button
            onClick={() => navigate('/barrier-failures')}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 group self-start sm:self-auto"
          >
            <span>Barrier Analytics Deep Dive</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={barrierFailuresData}
              margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
            >
              <XAxis
                type="number"
                stroke="#475569"
                tick={{ fill: 'currentColor', fontSize: 11 }}
              />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#475569"
                tick={{ fill: 'currentColor', fontSize: 11, fontWeight: 500 }}
                width={140}
              />
              <Tooltip
                cursor={{ fill: 'transparent' }}
                formatter={(val: any) => [`${val} Occurrences`, 'Frequency']}
                contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={20}>
                {barrierFailuresData.map((entry, index) => (
                  <Cell stroke="transparent" key={`cell-barrier-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* IOGP Life-Saving Rule Distribution - Full Width */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-1">
              <PieIcon className="w-4 h-4 text-amber-400" />
              IOGP Life-Saving Rule Distribution
            </h3>
            <p className="text-xs text-slate-500">
              Distribution across all 9 standardized oil & gas life-saving rules
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="h-56 w-full relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">9</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rules</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  stroke="none"
                  data={lsrDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {lsrDistributionData.map((entry, index) => (
                    <Cell stroke="transparent" key={`cell-lsr-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any, name: any) => [`${val} Reports`, name]}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
            {lsrDistributionData.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-400 whitespace-normal leading-tight">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white shrink-0 ml-2">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent High-Risk Reports Table */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-red-400" />
              Recent High-Risk Reports
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time feed of hazardous incidents prioritized by the Safety-NLP engine
            </p>
          </div>

          <button
            onClick={() => navigate('/reports')}
            className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 group"
          >
            <span>View All Reports</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <ReportTable reports={reports} maxRows={6} />
      </div>
    </motion.div>
  );
};








