import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BrainCircuit,
  UploadCloud,
  FileSpreadsheet,
  LineChart,
  ShieldAlert,
  MapPin,
  Cpu,
  Settings as SettingsIcon,
  X,
  Activity,
  CheckCircle2,
  LayoutGrid,
  BookOpen,
  Layers,
  Building2
} from 'lucide-react';

import { SidebarToggleButton } from "./SidebarToggleButton";

interface SidebarProps {
  onDesktopToggle?: () => void;
  isOpen: boolean;
  onClose: () => void;
  isDesktopOpen?: boolean;
  isPinned?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isDesktopOpen = true, isPinned = false, onDesktopToggle, onMouseEnter, onMouseLeave }) => {
  const mainNavItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Safety Reports', path: '/reports', icon: FileSpreadsheet },
    { name: 'AI Analyzer', path: '/analyzer', icon: BrainCircuit },
    { name: 'CSV Bulk Import', path: '/bulk-upload', icon: UploadCloud },
    { name: 'Analytics', path: '/analytics', icon: LineChart },
    { name: 'SIF Risk', path: '/barrier-failures', icon: ShieldAlert },
    { name: 'Shift Radar', path: '/shift-radar', icon: LayoutGrid },
    { name: 'Sites', path: '/sites', icon: MapPin },
  ];

  

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white/95 lg:bg-white/90 dark:bg-[#0A0E14]/95 lg:dark:bg-[#0A0E14]/90 backdrop-blur-xl border-r border-slate-200 dark:border-dark-border flex flex-col transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isDesktopOpen ? 'lg:translate-x-0 shadow-2xl' : 'lg:-translate-x-full'}`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-200 dark:border-dark-border/80 bg-transparent">
          <NavLink to="/" className="flex items-center gap-3 group" onClick={onClose}>
            <div className="relative flex items-center justify-center">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:scale-105 transition-transform duration-300 drop-shadow-md group-hover:drop-shadow-[0_0_12px_rgba(249,115,22,0.6)]">
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                </defs>
                {/* Outer Shield Layer */}
                <path d="M20 3L35 9.5V22C35 29.5 28.5 35 20 37C11.5 35 5 29.5 5 22V9.5L20 3Z" fill="url(#logoGrad)" />
                {/* Inner Cutout (Matches Sidebar Background) */}
                <path d="M20 7L31 11.5V21.5C31 27.5 26 31.5 20 33C14 31.5 9 27.5 9 21.5V11.5L20 7Z" className="fill-slate-50 dark:fill-[#080B10] transition-colors" />
                {/* Central Core Shield */}
                <path d="M20 11L26 13.5V20.5C26 24.5 23.5 27.5 20 29C16.5 27.5 14 24.5 14 20.5V13.5L20 11Z" fill="url(#logoGrad)" />
                {/* Inner detail (White / Dark mode adaptive) */}
                <circle cx="20" cy="18" r="2.5" className="fill-white dark:fill-slate-900 transition-colors" />
                <path d="M20 23V25" className="stroke-white dark:stroke-slate-900 transition-colors" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="text-sm font-extrabold tracking-wider text-slate-900 dark:text-white font-mono block leading-tight uppercase">
                Prahari
              </span>
              <span className="text-[10px] text-orange-400 font-medium tracking-tight block uppercase">
                Safety Intelligence
              </span>
            </div>
          </NavLink>
          <div className="flex items-center gap-1">
            {onDesktopToggle && (
              <div className="hidden lg:flex">
                <SidebarToggleButton 
                  onClick={onDesktopToggle} 
                  isOpen={isDesktopOpen} 
                  tooltipSide="right"
                />
              </div>
            )}
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-dark-cardHover transition-colors"
              aria-label="Close Mobile Navigation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Control Room
          </div>

          {mainNavItems.map((item) => {
            const Icon = item.icon;
            // Rename Barrier Failures to SIF Risk dynamically in UI
            const displayName = item.name === 'Barrier Failures' ? 'SIF Risk' : item.name;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.1)]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-dark-cardHover/70 border border-transparent'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-orange-400' : 'text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                      }`}
                    />
                    <span className="flex-1">{displayName}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        
        </aside>
    </>
  );
};


