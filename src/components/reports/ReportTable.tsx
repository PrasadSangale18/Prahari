import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SafetyReport } from '../../types/safety';
import { Skeleton } from '../common/Skeleton';
import { Badge } from '../common/Badge';
import { useSafety } from '../../context/SafetyContext';
import { Eye, ChevronRight, ChevronLeft, CheckCircle2, Trash2, ArrowUpDown, Activity, Truck, Wrench, HardHat, Flame, Box } from 'lucide-react';

interface ReportTableProps {
  reports: SafetyReport[];
  loading?: boolean;
  maxRows?: number;
  pageSize?: number;
  showActions?: boolean;
  onDelete?: (id: string) => void;
  onComplete?: (id: string) => void;
}

type SortField = 'date' | 'riskLevel' | 'priority' | 'reportId' | 'site';
type SortOrder = 'asc' | 'desc';

const getActivityConfig = (activity: string) => {
  const lower = activity.toLowerCase();
  if (lower.includes('truck')) return { icon: Truck, color: 'text-blue-500 dark:text-blue-400' };
  if (lower.includes('pump') || lower.includes('repair') || lower.includes('fixing')) return { icon: Wrench, color: 'text-orange-500 dark:text-orange-400' };
  if (lower.includes('scaffold') || lower.includes('building') || lower.includes('digging')) return { icon: HardHat, color: 'text-amber-500 dark:text-amber-400' };
  if (lower.includes('weld') || lower.includes('burner')) return { icon: Flame, color: 'text-red-500 dark:text-red-400' };
  if (lower.includes('tight space') || lower.includes('tank')) return { icon: Box, color: 'text-purple-500 dark:text-purple-400' };
  return { icon: Activity, color: 'text-slate-500 dark:text-slate-400' };
};

export const ReportTable: React.FC<ReportTableProps> = ({
  reports,
  maxRows,
  pageSize,
  showActions = true,
  onDelete,
  onComplete
}) => {
  const { setSelectedReport } = useSafety();
  const navigate = useNavigate();
  const location = useLocation();
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [reports]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
    setCurrentPage(1);
  };

  const sortedReports = [...reports].sort((a, b) => {
    let comparison = 0;
    if (sortField === 'date') {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else if (sortField === 'riskLevel') {
      const riskOrder = { 'Critical': 3, 'High': 2, 'Medium': 1, 'Low': 0 };
      comparison = riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
    } else if (sortField === 'priority') {
      const prioOrder = { 'P1 - Critical': 3, 'P2 - High': 2, 'P3 - Medium': 1, 'P4 - Low': 0 };
      comparison = prioOrder[a.priority] - prioOrder[b.priority];
    } else if (sortField === 'reportId') {
      comparison = a.reportId.localeCompare(b.reportId);
    } else if (sortField === 'site') {
      comparison = a.site.localeCompare(b.site);
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const actualPageSize = pageSize || maxRows || reports.length;
  const totalPages = Math.ceil(sortedReports.length / actualPageSize);
  const startIndex = (currentPage - 1) * actualPageSize;
  const displayReports = sortedReports.slice(startIndex, startIndex + actualPageSize);

  if (reports.length === 0) {
    return (
      <div className="w-full p-8 text-center bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl text-slate-500">
        <p className="text-sm">No safety reports match the selected criteria.</p>
      </div>
    );
  }

  const SortHeader = ({ field, label }: { field: SortField, label: string }) => (
    <th 
      className="py-1 px-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-1.5">
        {label}
        <ArrowUpDown className={`w-3 h-3 ${sortField === field ? 'text-orange-500' : 'text-slate-400 opacity-50'}`} />
      </div>
    </th>
  );

  return (
    <div className="w-full overflow-x-auto overflow-y-auto max-h-[calc(100vh-220px)] rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-[#0D1117]">
      <table className="w-full min-w-[600px] md:min-w-[900px] text-left text-[10px] text-slate-700 dark:text-slate-300">
        <thead className="sticky top-0 z-10 bg-white dark:bg-[#11161D] text-[10px] text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-dark-border">
          <tr>
            <SortHeader field="reportId" label="Report ID" />
            <th className="py-1 px-1.5 hidden md:table-cell">Status</th>
            <SortHeader field="site" label="Site" />
            <th className="py-1 px-1.5">Activity</th>
            <th className="py-1 px-1.5 hidden md:table-cell">SIF Status</th>
            <th className="py-1 px-1.5 hidden md:table-cell">Life-Saving Rule</th>
            <th className="py-1 px-1.5 hidden md:table-cell">Barrier Failure</th>
            <SortHeader field="date" label="Date" />
            <th className="py-1 px-1.5 hidden md:table-cell">Time</th>
            {showActions && <th className="py-1 px-1.5 text-right">Action</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-border/60">
          {displayReports.map((report) => (
            <tr
              key={report.id}
              onClick={() => {
                setSelectedReport(report);
                if (location.pathname === '/reports' || location.pathname.startsWith('/reports/')) {
                  navigate(`/reports/${encodeURIComponent(report.reportId || report.id)}`);
                }
              }}
              className="hover:bg-slate-100 dark:hover:bg-dark-cardHover/70 cursor-pointer transition-colors group"
            >
              <td className="py-1 px-1.5 font-mono font-medium text-orange-400">
                {report.reportId}
              </td>
              <td className="py-1 px-1.5 hidden md:table-cell">
                {report.status === 'Closed' ? (
                  <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Closed
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider border border-amber-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                    Open
                  </span>
                )}
              </td>
              <td className="py-1 px-1.5 text-slate-700 dark:text-slate-300 font-medium whitespace-normal">
                {report.site}
              </td>
              <td className="py-2 px-1.5 whitespace-normal break-words">
                {(() => {
                  const { icon: ActivityIcon, color } = getActivityConfig(report.activity);
                  return (
                    <div className="flex items-start gap-2">
                      <ActivityIcon className={`w-4 h-4 mt-0.5 shrink-0 ${color}`} />
                      <span className="text-slate-700 dark:text-slate-300 font-medium text-[11px] sm:text-xs leading-snug">{report.activity}</span>
                    </div>
                  );
                })()}
              </td>
              <td className="py-1 px-1.5 hidden md:table-cell">
                <Badge type="classification" value={report.classification} size="md" />
              </td>
              <td className="py-1 px-1.5 hidden md:table-cell">
                <Badge type="lsr" value={report.lifeSavingRule} size="sm" />
              </td>
              <td className="py-1 px-1.5 hidden md:table-cell text-slate-700 dark:text-slate-300 whitespace-normal break-words ">
                {report.barrierFailure}
              </td>
              <td className="py-1 px-1.5 font-mono text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                {report.date}
              </td>
                <td className="py-1 px-1.5 hidden md:table-cell font-mono text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {(() => {
                    if ((report as any).time) return (report as any).time;
                    const num = parseInt(report.id.replace(/\D/g, '')) || Math.floor(Math.random() * 100);
                    const hour = 8 + (num % 9); // 8 AM to 4 PM
                    const minute = (num * 17) % 60;
                    const ampm = hour >= 12 ? 'pm' : 'am';
                    const displayHour = hour > 12 ? hour - 12 : hour;
                    return `${displayHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${ampm}`;
                  })()}
                </td>
              {showActions && (
                <td className="py-1 px-1.5 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    {onComplete && report.status !== 'Closed' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onComplete(report.id);
                        }}
                        className="p-1.5 rounded bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 transition-colors"
                        title="Mark Complete"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(report.id);
                        }}
                        className="p-1.5 rounded bg-red-500/10 text-red-600 hover:bg-red-500/20 transition-colors"
                        title="Delete Report"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedReport(report);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-orange-500/50 transition-colors"
                      >
                      <Eye className="w-3.5 h-3.5 text-orange-400" />
                      <span>View</span>
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      
      {pageSize && totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-slate-200 dark:border-dark-border text-xs text-slate-500 dark:text-slate-400 bg-white dark:bg-[#11161D]">
          <div>
            Showing <span className="font-bold text-slate-900 dark:text-white">{(currentPage - 1) * pageSize + 1}</span> to{' '}
            <span className="font-bold text-slate-900 dark:text-white">{Math.min(currentPage * pageSize, sortedReports.length)}</span> of{' '}
            <span className="font-bold text-slate-900 dark:text-white">{sortedReports.length}</span> reports
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-dark-cardHover border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:pointer-events-none hover:text-slate-900 dark:text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-mono px-2 font-semibold text-slate-900 dark:text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-dark-cardHover border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:pointer-events-none hover:text-slate-900 dark:text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

