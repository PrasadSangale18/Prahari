import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart as LineChartIcon,
  BarChart3,
  PieChart as PieIcon,
  Filter,
  Calendar,
  Layers,
  TrendingUp,
  Zap,
  Activity,
  AlertOctagon,
  ShieldCheck
} from 'lucide-react';
import { MetricCard } from '../components/common/MetricCard';
import { mockSites } from '../data/mockSites';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  CartesianGrid,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';

import { PageHeader } from '../components/common/PageHeader';

export const Analytics: React.FC = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('3m');
  const [selectedSiteFilter, setSelectedSiteFilter] = useState('All');
  const [selectedLSRFilter, setSelectedLSRFilter] = useState('All');

  // SIF Reports Over Time (Monthly Trend)
  
  // Dynamic scaling based on date range for prototype demonstration
  const timeScale = dateRange === '30d' ? 0.2 : dateRange === '3m' ? 0.5 : dateRange === '1y' ? 2 : 4;
  
  // Additional scale to simulate data changing when a specific site is selected
  const siteScale = selectedSiteFilter === 'All' ? 1 : 0.15 + (selectedSiteFilter.length % 5) * 0.05;
  const scale = timeScale * siteScale;

  const timeSeriesData = [
    { month: 'Oct 2025', sif: Math.round(14 * scale), high: Math.round(32 * scale), nonSif: Math.round(98 * scale) },
    { month: 'Nov 2025', sif: Math.round(18 * scale), high: Math.round(38 * scale), nonSif: Math.round(112 * scale) },
    { month: 'Dec 2025', sif: Math.round(22 * scale), high: Math.round(45 * scale), nonSif: Math.round(120 * scale) },
    { month: 'Jan 2026', sif: Math.round(19 * scale), high: Math.round(41 * scale), nonSif: Math.round(105 * scale) },
    { month: 'Feb 2026', sif: Math.round(26 * scale), high: Math.round(52 * scale), nonSif: Math.round(130 * scale) },
    { month: 'Mar 2026', sif: Math.round(24 * scale), high: Math.round(48 * scale), nonSif: Math.round(125 * scale) },
  ];

  const baseSiteDensityData = [
    { site: 'Duliajan', density: 28.4, total: Math.round(324 * timeScale), sif: Math.round(92 * timeScale), fill: '#EF4444' },
    { site: 'Bagjan', density: 25.3, total: Math.round(194 * timeScale), sif: Math.round(49 * timeScale), fill: '#F87171' },
    { site: 'Digboi', density: 23.8, total: Math.round(281 * timeScale), sif: Math.round(67 * timeScale), fill: '#FB923C' },
    { site: 'Naharkatiya', density: 18.1, total: Math.round(215 * timeScale), sif: Math.round(39 * timeScale), fill: '#FBBF24' },
    { site: 'Moran', density: 17.2, total: Math.round(412 * timeScale), sif: Math.round(71 * timeScale), fill: '#3B82F6' },
    { site: 'Kumchai', density: 16.9, total: Math.round(142 * timeScale), sif: Math.round(24 * timeScale), fill: '#60A5FA' },
    { site: 'Kusijan', density: 15.8, total: Math.round(120 * timeScale), sif: Math.round(19 * timeScale), fill: '#34D399' },
    { site: 'Jorhat', density: 13.1, total: Math.round(168 * timeScale), sif: Math.round(22 * timeScale), fill: '#10B981' },
    { site: 'Shalmari', density: 12.7, total: Math.round(110 * timeScale), sif: Math.round(14 * timeScale), fill: '#059669' },
    { site: 'Borbil', density: 11.5, total: Math.round(95 * timeScale), sif: Math.round(11 * timeScale), fill: '#047857' },
  ];

  const siteDensityData = selectedSiteFilter === 'All' 
    ? baseSiteDensityData 
    : baseSiteDensityData.filter(d => selectedSiteFilter.includes(d.site));

  const barrierFailureData = [
    { name: 'LOTO Not Applied', value: Math.round(127 * scale), color: '#EF4444' },
    { name: 'No Fire Watch', value: Math.round(94 * scale), color: '#F97316' },
    { name: 'Expired Permit', value: Math.round(71 * scale), color: '#8B5CF6' },
    { name: 'Gas Test Missing', value: Math.round(53 * scale), color: '#EC4899' },
    { name: 'PPE Failure', value: Math.round(38 * scale), color: '#3B82F6' },
  ];

  const activityData = [
    { activity: 'Confined-space entry', count: Math.round(38 * scale), fill: '#EF4444' },
    { activity: 'Pipe welding', count: Math.round(32 * scale), fill: '#F59E0B' },
    { activity: 'Centrifugal pump overhaul', count: Math.round(29 * scale), fill: '#8B5CF6' },
    { activity: 'Heavy crane lift', count: Math.round(26 * scale), fill: '#EC4899' },
    { activity: 'High-pressure line bleeding', count: Math.round(21 * scale), fill: '#3B82F6' },
    { activity: 'Scaffolding erection', count: Math.round(18 * scale), fill: '#06B6D4' },
    { activity: 'Pig receiver door opening', count: Math.round(14 * scale), fill: '#10B981' },
  ];

  const lsrDistributionData = [
    { name: 'Energy Isolation (LOTO)', value: Math.round(42 * scale), color: '#EF4444' },
    { name: 'Confined Space', value: Math.round(35 * scale), color: '#F97316' },
    { name: 'Working at Height', value: Math.round(29 * scale), color: '#10B981' },
    { name: 'Line of Fire', value: Math.round(24 * scale), color: '#06B6D4' },
    { name: 'Bypass Safety Controls', value: Math.round(19 * scale), color: '#F43F5E' },
    { name: 'Driving', value: Math.round(15 * scale), color: '#A855F7' },
  ];

  const rootCauseData = [
    { subject: 'Work at Height', A: Math.min(100, Math.round(75 * scale)), fullMark: 100 },
    { subject: 'Pressure Lines', A: Math.min(100, Math.round(50 * scale)), fullMark: 100 },
    { subject: 'Toxic H2S Gas', A: Math.min(100, Math.round(65 * scale)), fullMark: 100 },
    { subject: 'Crane Rigging', A: Math.min(100, Math.round(40 * scale)), fullMark: 100 },
    { subject: 'LOTO Isolation', A: Math.min(100, Math.round(85 * scale)), fullMark: 100 },
    { subject: 'Hot Work/Spark', A: Math.min(100, Math.round(55 * scale)), fullMark: 100 },
  ];

  const riskDistributionData = [
    { name: 'Critical SIF', value: Math.round(24 * scale), color: '#EF4444' },
    { name: 'High Risk', value: Math.round(87 * scale), color: '#F59E0B' },
    { name: 'Medium Risk', value: Math.round(168 * scale), color: '#EAB308' },
    { name: 'Low / Non-SIF', value: Math.round(312 * scale), color: '#10B981' },
  ];


  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">

      <PageHeader 
        title="Analytics" 
        subtitle="Macro-level safety telemetry and trend analysis. Correlate SIF precursor rates against operational volume to measure intervention effectiveness."
      >
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-orange-500"
          >
            <option value="30d">Last 30 Days</option>
            <option value="3m">Last 3 Months</option>
            <option value="1y">Last 1 Year</option>
            <option value="all">All Time</option>
          </select>

          <select
            value={selectedSiteFilter}
            onChange={(e) => setSelectedSiteFilter(e.target.value)}
            className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-orange-500"
          >
            <option value="All">All Sites</option>
            {mockSites.map(site => (
              <option key={site.id} value={site.name}>{site.name}</option>
            ))}
          </select>
        </div>
      </PageHeader>

      {/* Monthly Trend Mini-Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="SIF Precursor Rate"
          value="5.67%"
          trend="+0.8%"
          
          icon={TrendingUp}
          colorScheme="red"
          subtitle={`${Math.round(24 * scale)} potential SIFs identified in current cycle`}
          onClick={() => navigate('/reports?class=SIF Potential')}
        />

        <MetricCard
          title="Dominant Barrier Gap"
          value="LOTO"
          trend={`${Math.round(127 * scale)} events`}
          icon={AlertOctagon}
          colorScheme="amber"
          subtitle="72% correlation with high-energy precursor events"
          onClick={() => navigate('/barrier-failures')}
        />

        <MetricCard
          title="AI Classification Accuracy"
          value="94.2%"
          trend="Validated Metric"
          icon={ShieldCheck}
          colorScheme="green"
          subtitle="Validated against OIL HSE senior inspector reviews"
          onClick={() => navigate('/architecture?tab=ai-model')}
        />
      </div>

      {/* SIF Reports Over Time (Full Width Area Chart) */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <LineChartIcon className="w-4 h-4 text-orange-400" />
              VOLUME
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Reports over time
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-red-500" />
              <span className="text-slate-700 dark:text-slate-300">SIF Potential</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-slate-700 dark:text-slate-300">Non-SIF</span>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeSeriesData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSif" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorNonSif" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E2837" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} />
              <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="sif" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorSif)" name="SIF Potential" />
              <Area type="monotone" dataKey="nonSif" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorNonSif)" name="Non-SIF" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid: Density by Site & SIF by Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SIF Density by Site */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
          <div className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-red-400" />
              SIF POTENTIAL
            </h3>
            <p className="text-xs text-slate-500">
              By site
            </p>
          </div>

          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={siteDensityData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <XAxis type="number" unit="%" stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} />
                <YAxis dataKey="site" type="category" stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} width={130} />
                <Tooltip cursor={{ fill: 'transparent' }} formatter={(val: any) => [`${val}% Density`, 'SIF Density']}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
                <Bar dataKey="density" radius={[0, 4, 4, 0]} maxBarSize={24}>
                  {siteDensityData.map((e, idx) => (
                    <Cell stroke="transparent" key={idx} fill={e.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SIF by Activity */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
          <div className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-purple-400" />
              EXPOSURE PATTERNS
            </h3>
            <p className="text-xs text-slate-500">
              High-risk observations by activity
            </p>
          </div>

          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={activityData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <XAxis type="number" stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} />
                <YAxis dataKey="activity" type="category" stroke="#475569" tick={{ fill: 'currentColor', fontSize: 11 }} width={140} />
                <Tooltip cursor={{ fill: 'transparent' }} formatter={(val: any) => [`${val} Precursors`, 'Count']}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={24}>
                  {activityData.map((e, idx) => (
                    <Cell stroke="transparent" key={idx} fill={e.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Analytics Dashboards - Bottom Half */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start mt-6">
        {/* IOGP Life-Saving Rule Distribution */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card flex flex-col h-full">
          <div className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-orange-400" />
              IOGP LIFE-SAVING RULE DISTRIBUTION
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Distribution across all 9 standardized oil & gas life-saving rules
            </p>
          </div>

          <div className="h-56 w-full relative mb-4">
            {/* Center Donut Label */}
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-2xl font-bold text-slate-900 dark:text-white leading-none">9</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">RULES</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie stroke="none" data={lsrDistributionData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={2} dataKey="value">
                  {lsrDistributionData.map((entry, index) => (
                    <Cell stroke="transparent" key={`lsr-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip cursor={{ fill: 'transparent' }} formatter={(val: any, name: any) => [`${val} Reports`, name]}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 gap-y-2 mt-auto text-[11px]">
            {lsrDistributionData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-400 whitespace-normal leading-tight">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white shrink-0">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Root Cause Exposure Vector (Radar Chart) */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card flex flex-col h-full">
          <div className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-purple-400" />
              ROOT CAUSE EXPOSURE VECTOR
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              IOGP safety category density across OIL sites
            </p>
          </div>

          <div className="flex-1 w-full min-h-[350px] mt-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="90%" data={rootCauseData}>
                <PolarGrid stroke="#475569" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 9 }} />
                <Radar name="Exposure" dataKey="A" stroke="#A855F7" fill="#A855F7" fillOpacity={0.5} />
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );

};
