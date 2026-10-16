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
    desc: string;
    time: string;
    color?: 'red' | 'amber' | 'blue' | 'green';
  }>>([
    {
      id: 1,
      title: 'LOTO Violation at Moran Basin',
      desc: 'Technician unbolting 450 PSI line without physical lockout hasp.',
      time: '10m ago',
      color: 'red'
    },
    {
      id: 2,
      title: 'Hot Work Without Fire Watch',
      desc: 'Welding in Digboi Column C-101 with missing continuous gas monitoring.',
      time: '2h ago',
      color: 'amber'
    },
    {
      id: 3,
      title: 'Daily NLP Precursor Batch Finished',
      desc: '1,248 near-miss records processed; 24 SIF-potential precursors identified.',
      time: '4h ago',
      color: 'blue'
    },
    {
      id: 4,
      title: 'Stop Work Authority Invoked at Duliajan',
      desc: 'HSE Officer halted scaffolding operation due to missing toe-boards.',
      time: '5h ago',
      color: 'red'
    },
    {
      id: 5,
      title: 'Barrier Restored at Naharkatiya',
      desc: 'Safety relief valve calibrated, physical tag locked, and permit closed.',
      time: '1d ago',
      color: 'green'
    }
  ]);

  // Load real notifications from database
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
          desc: string;
          time: string;
          color?: 'red' | 'amber' | 'blue' | 'green';
        }> = [
          ...openSifs.map(r => ({
            id: `rep-${r.id}`,
            title: `${r.lifeSavingRule || 'SIF Precursor'} • ${r.site}`,
            desc: r.rawText ? (r.rawText.length > 90 ? r.rawText.slice(0, 90) + '...' : r.rawText) : 'Critical energy exposure detected with barrier failure.',
            time: r.date || 'Recent',
            color: 'red' as const
          })),
          ...openHigh.map(r => ({
            id: `rep-${r.id}`,
            title: `${r.activity || 'Field Hazard'} • ${r.site}`,
            desc: r.rawText ? (r.rawText.length > 90 ? r.rawText.slice(0, 90) + '...' : r.rawText) : 'High risk field observation flagged for HSE inspection.',
            time: r.date || 'Today',
            color: 'amber' as const
          })),
          {
            id: 'sys-nlp',
            title: 'Daily NLP Precursor Batch Finished',
            desc: `${reports.length} safety reports processed; zero-shot reasoning active across all sites.`,
            time: 'Live',
            color: 'blue' as const
          },
          ...resolved.map(r => ({
            id: `rep-res-${r.id}`,
            title: `Barrier Restored • ${r.site}`,
            desc: r.actionTaken || 'Control measures verified and SWA released by HSE inspection team.',
            time: r.date || 'Verified',
            color: 'green' as const
          }))
        ];

        if (loaded.length > 0) {
          setNotifications(loaded);
        }
      } catch (err) {
        console.warn('Could not load dynamic alerts:', err);
      }
    };

    loadDynamicAlerts();
    return () => { isMounted = false; };
  }, [refreshTrigger]);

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

      {/* Center: Prahari Shield Emblem + Big Capital PRAHARI Brand Title */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-auto">
        <Link
          to="/"
          className="flex items-center gap-2 group select-none whitespace-nowrap"
        >
          <img 
            src="/prahari-logo.svg" 
            alt="Prahari Shield" 
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain drop-shadow-[0_2px_8px_rgba(249,115,22,0.5)] group-hover:scale-110 transition-transform duration-200" 
          />
          <span className="text-base sm:text-xl md:text-2xl font-black tracking-[0.16em] sm:tracking-[0.25em] text-slate-900 dark:text-white uppercase font-mono group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors drop-shadow-sm">
            PRAHARI
          </span>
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
                    Alerts
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30">
                    {notifications.length}
                  </span>
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={() => setNotifications([])}
                    className="text-[11px] font-medium text-slate-400 hover:text-red-500 transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Simple Scrollable Alerts List */}
              <div className="mt-3 space-y-2.5 max-h-[360px] overflow-y-auto custom-scrollbar pr-1">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    <CheckCircle className="w-6 h-6 mx-auto mb-2 text-emerald-500/80" />
                    No new alerts.
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        navigate('/reports');
                        setShowNotifications(false);
                      }}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border hover:border-orange-500/40 dark:hover:border-orange-500/40 transition-colors cursor-pointer relative group"
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setNotifications(prev => prev.filter(n => n.id !== notif.id));
                        }}
                        className="absolute top-2.5 right-2.5 p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        aria-label="Dismiss alert"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-start gap-2.5 pr-6">
                        <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          notif.color === 'red' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' :
                          notif.color === 'amber' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]' :
                          notif.color === 'green' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' :
                          'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {notif.title}
                            </h4>
                            <span className="text-[10px] text-slate-400 font-mono shrink-0">
                              {notif.time}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                            {notif.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-slate-200 dark:border-dark-border mt-3 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {notifications.length} active alert{notifications.length === 1 ? '' : 's'}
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

