import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ShieldAlert, AlertTriangle, BookOpen, AlertOctagon, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';

const rules = [
  {
    id: '01',
    name: 'Bypass Safety Controls',
    description: 'Obtain authorization before overriding or disabling any safety controls.',
    risk: 'CRITICAL',
    reports: 12
  },
  {
    id: '02',
    name: 'Confined Space',
    description: 'Obtain authorization before entering confined spaces.',
    risk: 'CRITICAL',
    reports: 18
  },
  {
    id: '03',
    name: 'Driving',
    description: 'Follow safe driving rules, including wearing seatbelts, adhering to speed limits, and avoiding distractions.',
    risk: 'HIGH',
    reports: 8
  },
  {
    id: '04',
    name: 'Energy Isolation (LOTO)',
    description: 'Verify isolation and ensure zero energy before starting work.',
    risk: 'CRITICAL',
    reports: 24
  },
  {
    id: '05',
    name: 'Hot Work',
    description: 'Control flammable materials and ignition sources during welding, cutting, or other hot work.',
    risk: 'HIGH',
    reports: 16
  },
  {
    id: '06',
    name: 'Line of Fire',
    description: 'Keep yourself and others out of the line of fire, including dropped objects and moving equipment.',
    risk: 'CRITICAL',
    reports: 31
  },
  {
    id: '07',
    name: 'Safe Mechanical Lifting',
    description: 'Plan lifting operations carefully and control the area to prevent accidents.',
    risk: 'HIGH',
    reports: 14
  },
  {
    id: '08',
    name: 'Work Authorization',
    description: 'Ensure a valid permit is in place when required for specific tasks.',
    risk: 'MEDIUM',
    reports: 22
  },
  {
    id: '09',
    name: 'Working at Height',
    description: 'Use appropriate fall protection and follow safety procedures when working at height.',
    risk: 'HIGH',
    reports: 15
  }
];

interface IOGPRulesProps {
  hideHeader?: boolean;
}

export const IOGPRules: React.FC<IOGPRulesProps> = ({ hideHeader = false }) => {
  const navigate = useNavigate();

  const getBadgeClass = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'HIGH': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'MEDIUM': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-8 pb-12">

      {!hideHeader && (
        <PageHeader 
          title="IOGP Life-Saving Rules" 
          subtitle="Standardized classification framework. Tracking violations across the 9 core IOGP rules to enforce fatal-risk mitigation and barrier integrity."
        />
      )}


      {/* Overview Block */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-500" /> Overview
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          The International Association of Oil & Gas Producers (IOGP) developed the Life-Saving Rules to provide workers with clear, actionable guidance to prevent fatal incidents in the industry. These rules are based on extensive data analysis, industry best practices, and feedback from users, focusing on activities most likely to result in fatalities. They are intended to complement, not replace, company safety management systems, policies, and procedures, ensuring that workers have control over life-saving actions during high-risk tasks.
        </p>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rules.map((rule) => (
          <div 
            key={rule.id}
            onClick={() => navigate(`/reports?rule=${encodeURIComponent(rule.name)}`)}
            className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-6 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
              <span className="text-8xl font-black font-mono">{rule.id}</span>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <span className="text-sm font-bold font-mono text-blue-500 mt-0.5">{rule.id}</span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{rule.name}</h3>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {rule.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/60 relative z-10">
              <span className={`px-2.5 py-1 rounded text-[10px] font-bold tracking-wider border ${getBadgeClass(rule.risk)}`}>
                {rule.risk} RISK
              </span>
              <div className="text-xs font-semibold text-slate-500 group-hover:text-blue-500 transition-colors flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                {rule.reports} Reports
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Purpose & Implementation Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" /> Purpose and Benefits
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">The Life-Saving Rules aim to:</p>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-3">
              <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
              <span>Prevent fatalities and serious injuries by focusing on high-risk activities.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
              <span>Standardize safety practices across the industry, creating a common safety language.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
              <span>Enhance awareness and ownership of critical safeguards among workers.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
              <span>Support contractors and employees in recognizing and mitigating hazards during operations.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Implementation
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Companies are encouraged to integrate these rules into their safety management systems, training programs, and operational procedures. Tools such as Start Work Checks, quick overview videos, and discussion guides help workers understand and apply the rules effectively on-site.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            By following these rules, workers can significantly reduce the risk of fatal incidents and contribute to a safer working environment in the oil and gas industry. Many organizations, including global operators, have adopted these rules to ensure consistent safety practices.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
