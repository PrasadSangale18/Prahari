import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  User,
  LogOut,
  Building2,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  ShieldCheck,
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
  const { isDarkMode, toggleDarkMode, user, logout, unreadAlertCount, addToast } = useSafety();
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

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'LOTO Violation at Moran Basin',
      time: '10m ago',
      desc: 'Technician unbolting 450 PSI line without physical lockout hasp.',
      type: 'red',
      icon: 'AlertTriangle'
    },
    {
      id: 2,
      title: 'Hot Work Without Fire Watch',
      time: '2h ago',
      desc: 'Welding in Digboi Column C-101 with missing continuous gas monitoring.',
      type: 'amber',
      icon: 'AlertTriangle'
    },
        {
      id: 3,
      title: 'Daily NLP Precursor Batch Finished',
      time: '4h ago',
      desc: '1,248 near-miss records processed; 24 SIF-potential precursors identified.',
      type: 'blue',
      icon: 'ShieldCheck'
    }
  ]);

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
    <header className="sticky top-0 z-30 h-16 bg-white/70 dark:bg-[#05080C]/70 backdrop-blur-xl border-b border-slate-200 dark:border-dark-border px-4 lg:px-8 flex items-center justify-between gap-4">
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

        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate flex items-center gap-2">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* Right: Theme Toggle, Notifications, Oil India Badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleDarkMode}
          className="relative p-2 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border text-slate-400 hover:text-orange-400 hover:bg-slate-100 dark:hover:bg-dark-cardHover transition-colors"
          title="Toggle Theme"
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
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-slate-900 dark:text-white text-[10px] font-bold flex items-center justify-center animate-pulse">{notifications.length}</span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-dark-border">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Critical Precursor Alerts
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-slate-500 text-xs">No new alerts.</div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        navigate('/reports');
                        setShowNotifications(false);
                      }}
                      className={`p-3 rounded-xl bg-white dark:bg-[#0D1117] border border-${notif.type}-500/20 hover:border-${notif.type}-500/40 transition-colors cursor-pointer relative group`}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setNotifications(prev => prev.filter(n => n.id !== notif.id));
                        }}
                        className="absolute top-2 right-2 p-1 rounded hover:bg-slate-100 dark:hover:bg-[#11161D] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        title="Dismiss"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <div className="flex items-center justify-between mb-1 pr-6">
                        <span className={`text-xs font-bold text-${notif.type}-600 dark:text-${notif.type}-400 flex items-center gap-1.5`}>
                          {notif.icon === 'AlertTriangle' ? <AlertTriangle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                          {notif.title}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{notif.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-tight">
                        {notif.desc}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        
        {/* Oil India Limited Badge */}
        <a
          href="https://www.oil-india.com/"
          target="_blank"
          rel="noopener noreferrer"
          title="Visit Official Oil India Limited Portal (oil-india.com)"
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border hover:border-amber-400/50 hover:bg-slate-100 dark:hover:bg-dark-cardHover transition-all cursor-pointer group shadow-2xs hover:shadow-xs"
        >
          <Building2 className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
          <div className="text-left">
            <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block leading-tight tracking-wide group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
              OIL INDIA LIMITED
            </span>
            <span className="text-[9px] text-slate-500 block leading-none font-mono">
              Govt. of India Enterprise
            </span>
          </div>
          <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-amber-500 transition-colors opacity-70 group-hover:opacity-100 shrink-0 ml-0.5" />
        </a>

        {/* User Profile Avatar / Menu */}
        <div className="relative lg:hidden" ref={userMenuRef}>
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 p-1.5 pl-2 rounded-xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-dark-cardHover transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-600/30 text-blue-700 dark:text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-xs">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'PS'}
            </div>
            <div className="hidden lg:block text-left mr-1">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block leading-tight">
                {user?.name || 'Prasad Sangale'}
              </span>
              <span className="text-[10px] text-slate-500 block leading-none">
                {user?.role || 'Chief HSE Superintendent'}
              </span>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-50 dark:bg-[#11161D] border border-slate-200 dark:border-dark-border shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="p-4 flex items-center gap-4 border-b border-slate-200 dark:border-dark-border">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-inner shrink-0">
                  {user?.name ? user.name.slice(0, 2).toUpperCase() : 'PS'}
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mb-0.5 truncate">{user?.name || 'Prasad Sangale'}</p>
                  <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-2 truncate">{user?.email || 'prasadsangale@oilindia.in'}</p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 uppercase tracking-widest">
                       <Building2 className="w-3 h-3 text-blue-500/70" /> ID: {user?.badgeId || 'OIL-HSE-8834'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-2 space-y-1">
                <button
                  onClick={() => {
                    navigate('/model');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-dark-cardHover rounded-xl transition-colors flex items-center gap-3"
                >
                  <Layers className="w-4 h-4 text-slate-400" />
                  System Architecture
                </button>
                <button
                  onClick={() => {
                    navigate('/settings');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-dark-cardHover rounded-xl transition-colors flex items-center gap-3"
                >
                  <SettingsIcon className="w-4 h-4 text-slate-400" />
                  Settings
                </button>
                <a
                  href="https://www.oil-india.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-dark-cardHover rounded-xl transition-colors flex items-center justify-between group"
                >
                  <span className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 text-amber-500" />
                    <span>Oil India Limited</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500" />
                </a>
                <div className="h-px bg-slate-200 dark:bg-dark-border my-1 mx-2" />
                <button
                  onClick={() => {
                    logout();
                    navigate('/login', { replace: true });
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors flex items-center gap-3"
                >
                  <LogOut className="w-4 h-4 text-red-500/70" />
                  Secure Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

