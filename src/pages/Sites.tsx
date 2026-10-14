import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockSites, addMockSite } from '../data/mockSites';
import { api } from '../services/api';
import { SiteSafetyProfile, SafetyReport } from '../types/safety';
import { Badge } from '../components/common/Badge';
import { ReportTable } from '../components/reports/ReportTable';
import { Modal } from '../components/common/Modal';
import { PageHeader } from '../components/common/PageHeader';
import {
  Building2,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  MapPin,
  ChevronRight,
  ArrowUpDown,
  Factory,
  Flame,
  Activity,
  Layers,
  ShieldCheck,
  Calendar,
  Plus
} from 'lucide-react';

type SortField = keyof SiteSafetyProfile;
type SortOrder = 'asc' | 'desc';

export const Sites: React.FC = () => {
  const [sites, setSites] = useState<SiteSafetyProfile[]>(mockSites);
  const [selectedSite, setSelectedSite] = useState<SiteSafetyProfile | null>(null);
  const [allReports, setAllReports] = useState<SafetyReport[]>([]);
  const [isAddingSite, setIsAddingSite] = useState(false);
  const [newSiteName, setNewSiteName] = useState('');
  const [newSiteType, setNewSiteType] = useState('');
  
  const [sortField, setSortField] = useState<SortField>('rank');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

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

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder(field === 'rank' || field === 'name' ? 'asc' : 'desc');
    }
  };

  const handleAddSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSiteName.trim() || !newSiteType.trim()) return;
    const newSite = addMockSite(newSiteName, newSiteType);
    setSites([...mockSites]);
    setIsAddingSite(false);
    setNewSiteName('');
    setNewSiteType('');
  };

  const sortedSites = [...sites].sort((a, b) => {
    let comparison = 0;
    
    if (sortField === 'riskLevel') {
      const riskOrder = { 'CRITICAL': 3, 'HIGH': 2, 'MEDIUM': 1, 'LOW': 0 };
      const rankA = riskOrder[a.riskLevel as keyof typeof riskOrder] ?? 0;
      const rankB = riskOrder[b.riskLevel as keyof typeof riskOrder] ?? 0;
      comparison = rankA - rankB;
    } else if (sortField === 'trend') {
      const parseTrend = (t: string) => parseFloat(t.replace('%', '').replace('+', ''));
      comparison = parseTrend(a.trend) - parseTrend(b.trend);
    } else {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === 'string' && typeof valB === 'string') {
        comparison = valA.localeCompare(valB);
      } else if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB;
      }
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  // Find reports for the selected site
  const siteReports = selectedSite
    ? allReports.filter((r) => r.site.toLowerCase().includes(selectedSite.name.slice(0, 6).toLowerCase()))
    : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">

      <PageHeader 
        title="Sites" 
        subtitle="Facility-level safety profiles. Benchmark SIF density, track incident-free days, and monitor localized hazard trends across all operating assets."
      />

      {/* Sites Ranking League Table */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Operational Asset SIF Density Rankings
            </h3>
            <p className="text-xs text-slate-500">
              Ranked by % of reported safety incidents containing serious injury/fatality precursors
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsAddingSite(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              Add New Site
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-[#0D1117]">
          <table className="w-full min-w-[800px] text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-white dark:bg-[#11161D] text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-dark-border">
              <tr>
                <th className="py-3.5 px-4 font-mono cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" onClick={() => handleSort('rank')}>
                  <div className="flex items-center gap-1.5">Rank <ArrowUpDown className={`w-3 h-3 ${sortField === 'rank' ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} /></div>
                </th>
                <th className="py-3.5 px-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1.5">Operating Asset <ArrowUpDown className={`w-3 h-3 ${sortField === 'name' ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} /></div>
                </th>
                <th className="py-3.5 px-4 hidden md:table-cell">
                  <div className="flex items-center gap-1.5">Installation Type</div>
                </th>
                <th className="py-3.5 px-4 hidden md:table-cell font-mono cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" onClick={() => handleSort('totalReports')}>
                  <div className="flex items-center gap-1.5">Total Reports <ArrowUpDown className={`w-3 h-3 ${sortField === 'totalReports' ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} /></div>
                </th>
                <th className="py-3.5 px-4 font-mono cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" onClick={() => handleSort('sifReports')}>
                  <div className="flex items-center gap-1.5">SIF Precursors <ArrowUpDown className={`w-3 h-3 ${sortField === 'sifReports' ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} /></div>
                </th>
                <th className="py-3.5 px-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" onClick={() => handleSort('sifDensity')}>
                  <div className="flex items-center gap-1.5">SIF Density <ArrowUpDown className={`w-3 h-3 ${sortField === 'sifDensity' ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} /></div>
                </th>
                <th className="py-3.5 px-4 hidden md:table-cell cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" onClick={() => handleSort('trend')}>
                  <div className="flex items-center gap-1.5">Trend <ArrowUpDown className={`w-3 h-3 ${sortField === 'trend' ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} /></div>
                </th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border/60">
              {sortedSites.map((site) => (
                <tr
                  key={site.id}
                  onClick={() => setSelectedSite(site)}
                  className="hover:bg-slate-100 dark:hover:bg-dark-cardHover/80 cursor-pointer transition-colors group"
                >
                  <td className="py-3 px-4 font-mono font-bold text-slate-500 dark:text-slate-400">
                    {site.rank < 10 ? `0${site.rank}` : site.rank}
                  </td>
                  <td className="py-3 px-4 text-slate-900 dark:text-white font-semibold flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{site.name}</span>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-slate-500 dark:text-slate-400 text-[11px]">
                    {site.type}
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell font-mono font-medium text-slate-700 dark:text-slate-300">
                    {site.totalReports}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-red-400">
                    {site.sifReports}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full ${
                            site.sifDensity > 22
                              ? 'bg-red-500'
                              : site.sifDensity > 15
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, site.sifDensity * 2.5)}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{site.sifDensity}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-700 dark:text-slate-300">
                    <span className={site.trend.startsWith('+') ? 'text-red-400' : 'text-emerald-400'}>
                      {site.trend}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSite(site);
                      }}
                      className="px-2.5 py-1 rounded bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 group-hover:border-orange-500/50 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Asset Inspection Modal */}
      {selectedSite && (
        <Modal
          isOpen={!!selectedSite}
          onClose={() => setSelectedSite(null)}
          maxWidth="4xl"
          title={
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-orange-400" />
              <span>{selectedSite.name} - Asset Intelligence Profile</span>
            </div>
          }
        >
          <div className="space-y-6">
            {/* Meta Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border text-xs">
              <div>
                <span className="text-slate-500 block">Asset Code:</span>
                <span className="font-mono font-bold text-orange-400">{selectedSite.code}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Overall Risk Rating:</span>
                <Badge type="risk" value={selectedSite.riskLevel} size="sm" />
              </div>
              <div>
                <span className="text-slate-500 block">Active Wells / Skids:</span>
                <span className="font-bold text-slate-900 dark:text-white">{selectedSite.activeWells || 24} units</span>
              </div>
              <div>
                <span className="text-slate-500 block">Days Since SIF Event:</span>
                <span className="font-bold text-emerald-400 font-mono">{selectedSite.lastIncidentDaysAgo} days</span>
              </div>
            </div>

            {/* Density & Hazard Profile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                  Precursor Density & Metrics
                </span>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-dark-border/40">
                    <span className="text-slate-500 dark:text-slate-400">Total Safety Reports:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{selectedSite.totalReports}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-dark-border/40">
                    <span className="text-slate-500 dark:text-slate-400">Confirmed SIF Precursors:</span>
                    <span className="font-mono font-bold text-red-400">{selectedSite.sifReports}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-dark-border/40">
                    <span className="text-slate-500 dark:text-slate-400">SIF Precursor Density:</span>
                    <span className="font-mono font-bold text-amber-400">{selectedSite.sifDensity}%</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500 dark:text-slate-400">Quarterly Trend:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{selectedSite.trend}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <Flame className="w-4 h-4" />
                    Top Active Site Hazard
                  </span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                    {selectedSite.topHazard}
                  </p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                  Field safety engineers at {selectedSite.name} are advised to audit primary isolation boundaries and enforce permit re-validation prior to shift changeovers.
                </p>
              </div>
            </div>

            {/* Related Reports for Site */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Recent Near-Miss Logs for this Installation
                </h4>
                <span className="text-xs text-slate-500">{siteReports.length} records</span>
              </div>
              <ReportTable reports={siteReports} maxRows={4} />
            </div>
          </div>
        </Modal>
      )}

      {/* Add Site Modal */}
      <Modal
        isOpen={isAddingSite}
        onClose={() => setIsAddingSite(false)}
        maxWidth="md"
        title={
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-orange-400" />
            <span>Add New Installation</span>
          </div>
        }
      >
        <form onSubmit={handleAddSite} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
              Operating Asset Name
            </label>
            <input
              type="text"
              required
              value={newSiteName}
              onChange={e => setNewSiteName(e.target.value)}
              placeholder="e.g. Duliajan Central Processing Facility"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
              Installation Type
            </label>
            <input
              type="text"
              required
              value={newSiteType}
              onChange={e => setNewSiteType(e.target.value)}
              placeholder="e.g. Central Gathering & Gas Compression"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
          <div className="pt-2 text-xs text-slate-500 italic">
            * Safety metrics, risk profile, and site code will be intelligently auto-generated for testing purposes.
          </div>
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors"
            >
              Provision Site
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
};


