import React, { useState, useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { ToastContainer } from '../common/Toast';
import { ReportDetailModal } from '../reports/ReportDetailModal';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Claude/ChatGPT-style sidebar:
  // Starts pinned (open) by default on desktop/laptop screens.
  // When unpinned/collapsed, moving cursor to the toggle button or left edge automatically slides open sidebar.
  // Removing cursor slides it back to collapsed. Clicking the button pins it open permanently.
  const [isPinned, setIsPinned] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('prahari_sidebar_pinned');
      if (saved !== null) {
        return saved === 'true';
      }
      return window.innerWidth >= 1024;
    }
    return true;
  });

  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 250);
  };

  const togglePin = () => {
    setIsPinned(prev => {
      const next = !prev;
      try {
        localStorage.setItem('prahari_sidebar_pinned', String(next));
      } catch (e) {
        // ignore
      }
      return next;
    });
  };

  // Visible if pinned OR hovered
  const isDesktopVisible = isPinned || isHovered;

  // Global Keyboard Shortcut: Ctrl+Shift+S (or Cmd+Shift+S on Mac) to toggle pinning
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (window.innerWidth >= 1024) {
          togglePin();
        } else {
          setSidebarOpen(prev => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#05080C] dark:text-slate-100 flex flex-col font-sans selection:bg-orange-600/30 transition-colors duration-200">
      
      {/* Futuristic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 left-[-10%] w-[40rem] h-[40rem] bg-orange-500/10 dark:bg-orange-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[35rem] h-[35rem] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }}></div>
      </div>

      {/* Left Edge Hover Trigger (Claude-style hover zone when unpinned) */}
      {!isPinned && (
        <div 
          onMouseEnter={handleMouseEnter}
          className="hidden lg:block fixed left-0 top-0 bottom-0 w-4 z-40 cursor-e-resize"
          title="Hover to peek sidebar"
        />
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Sidebar Navigation */}
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
          isDesktopOpen={isDesktopVisible}
          isPinned={isPinned}
          onDesktopToggle={togglePin}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        />

        {/* Main Content Area */}
        <div className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out ${isPinned ? 'lg:pl-64' : 'lg:pl-0'}`}>
          {/* Top Navbar */}
          <Navbar 
            onMenuToggle={() => setSidebarOpen(!sidebarOpen)} 
            onDesktopMenuToggle={togglePin}
            onDesktopMouseEnter={handleMouseEnter}
            onDesktopMouseLeave={handleMouseLeave}
            isDesktopOpen={isDesktopVisible}
            isPinned={isPinned}
          />

          {/* Page Main Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto relative z-10">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Floating System Toasts */}
      <ToastContainer />

      {/* Global Report Detail Modal (Explainable AI Inspector) */}
      <ReportDetailModal />
    </div>
  );
};
