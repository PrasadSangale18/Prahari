import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, ChevronRight, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockSites } from '../data/mockSites';
import { PageHeader } from '../components/common/PageHeader';
import { SiteBlueprintMap } from '../components/heatmap/SiteBlueprintMap';
import { getSiteBlueprint, BlueprintZone } from '../data/mockBlueprintZones';
import { RegionalMap } from '../components/heatmap/RegionalMap';
import { Map, ArrowLeft } from 'lucide-react';

export const HeatMap: React.FC = () => {
  const [viewMode, setViewMode] = useState<'MACRO' | 'MICRO'>('MACRO');
  const [currentSiteId, setCurrentSiteId] = useState(mockSites[0].id);
  const [blueprint, setBlueprint] = useState(getSiteBlueprint(mockSites[0].id));
  const [selectedZone, setSelectedZone] = useState<BlueprintZone>(blueprint.zones[0]);
  const navigate = useNavigate();

  useEffect(() => {
    if (viewMode === 'MICRO') {
      const newBlueprint = getSiteBlueprint(currentSiteId);
      setBlueprint(newBlueprint);
      setSelectedZone(newBlueprint.zones[0]);
    }
  }, [currentSiteId, viewMode]);

  const getBadgeClass = (risk: string) => {
    switch (risk) {
      case 'SIF Potential': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'Non-SIF': return 'bg-sky-500/10 text-sky-500 border-sky-500/20';
      case 'CRITICAL': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'HIGH': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'MEDIUM': return 'bg-amber-500/10 text-yellow-500 border-yellow-500/20';
      default: return 'bg-sky-500/10 text-sky-500 border-sky-500/20';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">

      <PageHeader 
        title="Next-Shift Risk Radar" 
        subtitle="Predictive operational view: Next shift planned jobs, open critical actions, and high-risk zones."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-[500px]">
        {/* Left Col: Blueprint / Map */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-4 shadow-sm">
            
            {viewMode === 'MACRO' ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border rounded-lg pl-2 pr-4 py-1 w-full sm:w-auto">
                  <Map className="w-4 h-4" />
                  <span>STATE VIEW (ASSAM, INDIA)</span>
                </div>
                {/* Legend beside State View */}
                <div className="hidden md:flex items-center gap-2 text-[10px] font-bold font-mono uppercase tracking-widest border border-slate-200 dark:border-dark-border rounded-lg px-2 py-1">
                  <div className="flex items-center gap-1 text-sky-500"><div className="w-2 h-2 rounded-full bg-sky-500"></div> LOW</div>
                  <div className="flex items-center gap-1 text-emerald-500"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> MEDIUM</div>
                  <div className="flex items-center gap-1 text-amber-500"><div className="w-2 h-2 rounded-full bg-amber-500"></div> HIGH</div>
                  <div className="flex items-center gap-1 text-red-500"><div className="w-2 h-2 rounded-full bg-red-500"></div> CRITICAL</div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setViewMode('MACRO')}
                  className="flex items-center justify-center p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                  title="Back to State Map"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="relative flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border rounded-lg pl-2 pr-1 py-1 w-full sm:w-auto">
                  <span className="w-4 h-4 border border-slate-500/30 grid grid-cols-2 grid-rows-2 gap-[1px] p-[2px] shrink-0">
                    <div className="bg-slate-500/30 rounded-[1px]"></div>
                    <div className="bg-slate-500/30 rounded-[1px]"></div>
                    <div className="bg-slate-500/30 rounded-[1px]"></div>
                    <div className="bg-slate-500/30 rounded-[1px]"></div>
                  </span>
                  <select 
                    value={currentSiteId}
                    onChange={(e) => setCurrentSiteId(e.target.value)}
                    className="bg-transparent border-none outline-none focus:ring-0 text-[10px] font-mono text-slate-700 dark:text-slate-300 uppercase tracking-widest w-full appearance-none cursor-pointer pr-6"
                  >
                    {mockSites.map(site => (
                      <option key={site.id} value={site.id} className="bg-white dark:bg-[#0D1117] text-slate-900 dark:text-slate-300">{site.name.toUpperCase()}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 pointer-events-none" />
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2 py-1 rounded border border-teal-500/20 shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400 animate-pulse"></div>
              LIVE TELEMETRY
            </div>
          </div>

          {/* The Actual Map Content */}
          {viewMode === 'MACRO' ? (
            <RegionalMap 
              onSiteClick={(site) => {
                setCurrentSiteId(site.id);
                setViewMode('MICRO');
              }} 
            />
          ) : (
            <SiteBlueprintMap 
              imageUrl={blueprint.imageUrl}
              zones={blueprint.zones} 
              selectedZoneId={selectedZone.id} 
              onZoneSelect={setSelectedZone} 
            />
          )}
        </div>

        {/* Right Col: Inspector */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-6 shadow-card flex flex-col min-w-0 max-h-[700px] overflow-y-auto lg:col-span-1">
          
          {viewMode === 'MACRO' ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[10px] font-bold uppercase tracking-widest text-orange-500 flex items-center gap-2">
                  <Target className="w-4 h-4" /> STATE ASSETS
                </h2>
              </div>
              <div className="flex flex-col gap-3 mt-4">
                {mockSites.map(site => (
                  <div 
                    key={site.id} 
                    onClick={() => {
                      setCurrentSiteId(site.id);
                      setViewMode('MICRO');
                    }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-[#0D1117] hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-colors flex flex-col gap-2 min-w-0"
                  >
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate" title={site.name}>{site.name}</span>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-[10px] text-slate-500 font-mono truncate" title={site.type}>{site.type}</span>
                      <span className="shrink-0 text-[10px] font-mono font-bold text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20">
                        {site.sifDensity}% SIF
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[10px] font-bold uppercase tracking-widest text-orange-500 flex items-center gap-2">
                  <Target className="w-4 h-4" /> SELECTED ZONE
                </h2>
              </div>

              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#0D1117] flex items-center justify-center border border-slate-200 dark:border-dark-border">
                  <selectedZone.icon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </div>
                <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{selectedZone.name}</h1>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-dark-border">
                  <span className="text-xs text-slate-500">Reports Analyzed</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedZone.reports}</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-dark-border">
                  <span className="text-xs text-slate-500">Current Risk Level</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getBadgeClass(selectedZone.risk)}`}>
                    <span className="mr-1.5 opacity-80">●</span>
                    {selectedZone.risk}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-dark-border">
                  <span className="text-xs text-slate-500">Dominant Hazard</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white text-right max-w-[150px] truncate">{selectedZone.dominantHazard}</span>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 mb-3">
                  <Target className="w-3.5 h-3.5" /> RECENT OBSERVATION
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
                  {selectedZone.recentObservation}
                </p>
                <button 
                  onClick={() => navigate('/reports')}
                  className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-500 flex items-center gap-1 transition-colors"
                >
                  Open safety report <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="mt-auto pt-6 border-t border-slate-200 dark:border-dark-border">
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-orange-400 flex items-center gap-1.5 mb-3">
                  <Lightbulb className="w-3.5 h-3.5" /> RECOMMENDED ACTION
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedZone.recommendedAction}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

