import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  User,
  LogOut,
  AlertTriangle,
  CheckCircle,
  ShieldCheck,
  ShieldAlert,
  Moon,
  Sun,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Layers,
  Settings as SettingsIcon
} from 'lucide-react';
import { SidebarToggleButton } from './SidebarToggleButton';
import { useSafety } from '../../context/SafetyContext';
import { api } from '../../services/api';

interface NavbarProps {
  onMenuToggle: () => void;
  onDesktopMenuToggle?: () => void;
  onDesktopMouseEnter?: () => void;
  onDesktopMouseLeave?: () => void;
  isDesktopOpen?: boolean;
  isPinned?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onMenuToggle, 
  onDesktopMenuToggle, 
  onDesktopMouseEnter,
  onDesktopMouseLeave,
  isDesktopOpen = true,
  isPinned = false 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode, user, logout, refreshTrigger } = useSafety();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [alertFilter, setAlertFilter] = useState<'all' | 'red' | 'amber' | 'system'>('all');

  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [notifications, setNotifications] = useState<Array<{
    id: string | number;
    title: string;
    time: string;
    desc: string;
    type: 'red' | 'amber' | 'blue' | 'purple' | 'green';
    category: string;
    reportId?: string;
  }>>([
    {
      id: 'default-1',
      title: 'LOTO Violation at Moran Basin',
      time: '10m ago',
      desc: 'Technician unbolting 450 PSI line without physical lockout hasp.',
      type: 'red',
      category: 'CRITICAL SIF'
    },
    {
      id: 'default-2',
      title: 'Hot Work Without Fire Watch',
      time: '2h ago',
      desc: 'Welding in Digboi Column C-101 with missing continuous gas monitoring.',
      type: 'amber',
      category: 'HIGH RISK'
    },
    {
      id: 'default-3',
      title: 'Daily NLP Precursor Batch Finished',
      time: '4h ago',
      desc: '1,248 near-miss records processed; 24 SIF-potential precursors identified.',
      type: 'blue',
      category: 'AI INTEL'
    },
    {
      id: 'default-4',
      title: 'Stop Work Authority Invoked at Duliajan',
      time: '5h ago',
      desc: 'HSE Officer halted scaffolding operation due to missing toe-boards and unharnessed work.',
      type: 'purple',
      category: 'SWA ACTION'
    },
    {
      id: 'default-5',
      title: 'High Pressure Barrier Restored at Naharkatiya',
      time: '1d ago',
      desc: 'Safety relief valve calibrated, physical tag locked, and permit closure verified.',
      type: 'green',
      category: 'RESOLVED'
    }
  ]);

  // Dynamically sync and load real SIF/precursor alerts from database
  useEffect(() => {
    let isMounted = true;
    const loadDynamicAlerts = async () => {
      try {
        const reports = await api.getReports();
        if (!isMounted || !reports || reports.length === 0) return;

        const openSifs = reports.filter(r => r.classification === 'SIF-Potential' && r.status === 'Open').slice(0, 5);
        const openHigh = reports.filter(r => r.riskLevel === 'High' && r.status === 'Open').slice(0, 3);
        const resolved = reports.filter(r => r.status === 'Mitigated' || r.status === 'Closed').slice(0, 2);

        const loaded: Array<{
          id: string | number;
          title: string;
          time: string;
          desc: string;
          type: 'red' | 'amber' | 'blue' | 'purple' | 'green';
          category: string;
          reportId?: string;
        }> = [
          ...openSifs.map(r => ({
            id: `rep-${r.id}`,
            title: `${r.lifeSavingRule || 'SIF Precursor'} at ${r.site}`,
            time: r.date || 'Recent',
            desc: r.rawText ? (r.rawText.length > 90 ? r.rawText.slice(0, 90) + '...' : r.rawText) : 'Critical energy exposure detected with barrier failure.',
            type: 'red' as const,
            category: 'CRITICAL SIF',
            reportId: r.id
          })),
          ...openHigh.map(r => ({
            id: `rep-${r.id}`,
            title: `${r.activity || 'Near-Miss'} at ${r.site}`,
            time: r.date || 'Today',
            desc: r.rawText ? (r.rawText.length > 90 ? r.rawText.slice(0, 90) + '...' : r.rawText) : 'High risk field observation flagged for HSE inspection.',
            type: 'amber' as const,
            category: 'HIGH RISK',
            reportId: r.id
          })),
          {
            id: 'sys-nlp',
            title: 'Daily NLP Precursor Batch Finished',
            time: 'Live',
            desc: `${reports.length} safety reports processed; zero-shot reasoning active across all sites.`,
            type: 'blue' as const,
            category: 'AI INTEL'
          },
          {
            id: 'swa-rule',
            title: 'Stop Work Authority Active for SIF Precursors',
            time: 'Enforced',
            desc: 'Immediate shutdown protocol active for any unisolated high-energy operations.',
            type: 'purple' as const,
            category: 'SWA ACTION'
          },
          ...resolved.map(r => ({
            id: `rep-res-${r.id}`,
            title: `Barrier Restored at ${r.site}`,
            time: r.date || 'Verified',
            desc: r.actionTaken || 'Control measures verified and SWA released by HSE inspection team.',
            type: 'green' as const,
            category: 'RESOLVED',
            reportId: r.id
          }))
        ];

        if (loaded.length > 0) {
          setNotifications(loaded);
        }
      } catch (err) {
        console.warn('Could not load dynamic alerts, keeping defaults:', err);
      }
    };

    loadDynamicAlerts();
    return () => { isMounted = false; };
  }, [refreshTrigger]);

  const filteredNotifications = notifications.filter(n => {
    if (alertFilter === 'all') return true;
    if (alertFilter === 'red') return n.type === 'red';
    if (alertFilter === 'amber') return n.type === 'amber';
    if (alertFilter === 'system') return n.type === 'blue' || n.type === 'purple' || n.type === 'green';
    return true;
  });

  // Determine current page title
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/analyzer': return 'AI Analyzer';
      case '/reports': return 'Safety Reports';
      case '/analytics': return 'Analytics';
      case '/barrier-failures': return 'SIF Risk';
      case '/shift-radar':
      case '/heat-map': return 'Shift Radar';
      case '/bulk-upload': return 'CSV Bulk Import';
      case '/rules': return 'IOGP Life-Saving Rules';
      case '/sites': return 'Sites';
      case '/model': return 'System Architecture';
      case '/architecture': return 'System Architecture';
      case '/settings': return 'Settings';
      default: return 'Prahari Console';
    }
  };

  return (
    <header className="relative sticky top-0 z-30 h-16 bg-white/70 dark:bg-[#05080C]/70 backdrop-blur-xl border-b border-slate-200 dark:border-dark-border px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Mobile Toggle, Desktop Toggle & Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile Toggle Button */}
        <div className="lg:hidden">
          <SidebarToggleButton onClick={onMenuToggle} />
        </div>
        
        {/* Desktop Toggle Button */}
        {onDesktopMenuToggle && !isPinned && (
          <div className="hidden lg:flex">
            <SidebarToggleButton 
              onClick={onDesktopMenuToggle} 
              onMouseEnter={onDesktopMouseEnter}
              onMouseLeave={onDesktopMouseLeave}
              isOpen={isDesktopOpen}
              isPinned={isPinned}
            />
          </div>
        )}

        <div className="hidden md:block min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate flex items-center gap-2 max-w-[160px] lg:max-w-xs">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* Center: Big Capital PRAHARI Brand Title */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-auto">
        <Link
          to="/"
          className="text-base sm:text-xl md:text-2xl font-black tracking-[0.18em] sm:tracking-[0.25em] text-slate-900 dark:text-white uppercase font-mono select-none hover:text-orange-500 dark:hover:text-orange-400 transition-colors drop-shadow-sm whitespace-nowrap"
        >
          PRAHARI
        </Link>
      </div>

      {/* Right: Theme Toggle, Notifications, Oil India Badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleDarkMode}
          className="relative p-2 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border text-slate-400 hover:text-orange-400 hover:bg-slate-100 dark:hover:bg-dark-cardHover transition-colors"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            className="relative p-2 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border text-slate-400 hover:text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-dark-cardHover transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse shadow-sm">
                {notifications.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-[420px] rounded-2xl bg-white dark:bg-[#0E131A] border border-slate-200 dark:border-dark-border shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 backdrop-blur-xl">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-dark-border">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-orange-500" />
                    Critical Precursor Alerts
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30">
                    {notifications.length}
                  </span>
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={() => setNotifications([])}
                    className="text-[11px] font-semibold text-slate-400 hover:text-red-500 transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 pt-2.5 pb-1 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setAlertFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 ${
                    alertFilter === 'all'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  All ({notifications.length})
                </button>
                <button
                  onClick={() => setAlertFilter('red')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 flex items-center gap-1.5 ${
                    alertFilter === 'red'
                      ? 'bg-red-500 text-white shadow-sm'
                      : 'text-red-600 dark:text-red-400 hover:bg-red-500/10'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  Critical ({notifications.filter(n => n.type === 'red').length})
                </button>
                <button
                  onClick={() => setAlertFilter('amber')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 flex items-center gap-1.5 ${
                    alertFilter === 'amber'
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Warnings ({notifications.filter(n => n.type === 'amber').length})
                </button>
                <button
                  onClick={() => setAlertFilter('system')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 flex items-center gap-1.5 ${
                    alertFilter === 'system'
                      ? 'bg-blue-500 text-white shadow-sm'
                      : 'text-blue-600 dark:text-blue-400 hover:bg-blue-500/10'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  System ({notifications.filter(n => n.type === 'blue' || n.type === 'purple' || n.type === 'green').length})
                </button>
              </div>

              {/* Scrollable Alerts List */}
              <div className="mt-2 space-y-2.5 max-h-[360px] overflow-y-auto custom-scrollbar pr-1">
                {filteredNotifications.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    <CheckCircle className="w-6 h-6 mx-auto mb-2 text-emerald-500/80" />
                    No active alerts in this category.
                  </div>
                ) : (
                  filteredNotifications.map(notif => {
                    const typeConfig = {
                      red: {
                        border: 'border-red-500/40 hover:border-red-500/70',
                        bg: 'bg-red-500/5 hover:bg-red-500/10 dark:bg-red-950/20 dark:hover:bg-red-950/30',
                        text: 'text-red-600 dark:text-red-400',
                        badgeBg: 'bg-red-500/15',
                        badgeText: 'text-red-600 dark:text-red-400',
                        badgeBorder: 'border-red-500/30',
                        icon: <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      },
                      amber: {
                        border: 'border-amber-500/40 hover:border-amber-500/70',
                        bg: 'bg-amber-500/5 hover:bg-amber-500/10 dark:bg-amber-950/20 dark:hover:bg-amber-950/30',
                        text: 'text-amber-600 dark:text-amber-400',
                        badgeBg: 'bg-amber-500/15',
                        badgeText: 'text-amber-600 dark:text-amber-400',
                        badgeBorder: 'border-amber-500/30',
                        icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      },
                      blue: {
                        border: 'border-blue-500/40 hover:border-blue-500/70',
                        bg: 'bg-blue-500/5 hover:bg-blue-500/10 dark:bg-blue-950/20 dark:hover:bg-blue-950/30',
                        text: 'text-blue-600 dark:text-blue-400',
                        badgeBg: 'bg-blue-500/15',
                        badgeText: 'text-blue-600 dark:text-blue-400',
                        badgeBorder: 'border-blue-500/30',
                        icon: <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      },
                      purple: {
                        border: 'border-purple-500/40 hover:border-purple-500/70',
                        bg: 'bg-purple-500/5 hover:bg-purple-500/10 dark:bg-purple-950/20 dark:hover:bg-purple-950/30',
                        text: 'text-purple-600 dark:text-purple-400',
                        badgeBg: 'bg-purple-500/15',
                        badgeText: 'text-purple-600 dark:text-purple-400',
                        badgeBorder: 'border-purple-500/30',
                        icon: <ShieldAlert className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      },
                      green: {
                        border: 'border-emerald-500/40 hover:border-emerald-500/70',
                        bg: 'bg-emerald-500/5 hover:bg-emerald-500/10 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/30',
                        text: 'text-emerald-600 dark:text-emerald-400',
                        badgeBg: 'bg-emerald-500/15',
                        badgeText: 'text-emerald-600 dark:text-emerald-400',
                        badgeBorder: 'border-emerald-500/30',
                        icon: <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      }
                    }[notif.type] || {
                      border: 'border-blue-500/40 hover:border-blue-500/70',
                      bg: 'bg-blue-500/5 hover:bg-blue-500/10 dark:bg-blue-950/20 dark:hover:bg-blue-950/30',
                      text: 'text-blue-600 dark:text-blue-400',
                      badgeBg: 'bg-blue-500/15',
                      badgeText: 'text-blue-600 dark:text-blue-400',
                      badgeBorder: 'border-blue-500/30',
                      icon: <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    };

                    return (
                      <div
                        key={notif.id}
                        onClick={() => {
                          navigate('/reports');
                          setShowNotifications(false);
                        }}
                        className={`p-3 rounded-xl border ${typeConfig.border} ${typeConfig.bg} transition-all cursor-pointer relative group shadow-sm`}
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setNotifications(prev => prev.filter(n => n.id !== notif.id));
                          }}
                          className="absolute top-2.5 right-2.5 p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                          aria-label="Dismiss alert"
                        >
                          <X className="w-3 h-3" />
                        </button>

                        <div className="flex items-center justify-between mb-1.5 pr-6">
                          <div className="flex items-center gap-2">
                            {typeConfig.icon}
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider ${typeConfig.badgeBg} ${typeConfig.badgeText} border ${typeConfig.badgeBorder}`}>
                              {notif.category}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">{notif.time}</span>
                        </div>

                        <h4 className={`text-xs font-bold ${typeConfig.text} leading-snug mb-1`}>
                          {notif.title}
                        </h4>

                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {notif.desc}
                        </p>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-slate-200 dark:border-dark-border mt-3 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {notifications.length} active precursor signal{notifications.length === 1 ? '' : 's'}
                </span>
                <button
                  onClick={() => {
                    navigate('/reports');
                    setShowNotifications(false);
                  }}
                  className="text-[11px] font-bold text-orange-500 hover:text-orange-400 transition-colors flex items-center gap-1"
                >
                  View All Reports →
                </button>
              </div>
            </div>
          )}
        </div>

        
        {/* Oil India Limited Badge (External Link) */}
        <a
          href="https://www.oil-india.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Official Oil India Limited Portal"
          className="hidden sm:flex items-center px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:border-amber-400/50 transition-all group cursor-pointer shadow-sm"
        >
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 tracking-wide group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
            OIL INDIA LIMITED
          </span>
        </a>

      </div>
    </header>
  );
};

