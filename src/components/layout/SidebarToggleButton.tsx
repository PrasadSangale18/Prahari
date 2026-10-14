import React, { useState } from 'react';

interface SidebarToggleButtonProps {
  onClick: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  isOpen?: boolean;
  isPinned?: boolean;
  className?: string;
  tooltipSide?: 'bottom' | 'right';
  ariaLabel?: string;
}

export const SidebarToggleButton: React.FC<SidebarToggleButtonProps> = ({
  onClick,
  onMouseEnter,
  onMouseLeave,
  isOpen = false,
  isPinned = false,
  className = '',
  tooltipSide = 'bottom',
  ariaLabel
}) => {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);

  // Detect Mac vs Windows/Linux
  const isMac = typeof window !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform || '');
  const shortcutText = isMac ? '⌘+Shift+S' : 'Ctrl+Shift+S';
  const labelText = isPinned ? 'Close sidebar' : (isOpen ? 'Pin sidebar' : 'Open sidebar');

  const tooltipPositionClass = tooltipSide === 'right'
    ? 'left-full top-1/2 -translate-y-1/2 ml-2.5'
    : 'top-full left-0 mt-2';

  const handleMouseEnter = () => {
    setIsTooltipVisible(true);
    if (onMouseEnter) onMouseEnter();
  };

  const handleMouseLeave = () => {
    setIsTooltipVisible(false);
    if (onMouseLeave) onMouseLeave();
  };

  return (
    <div 
      className="relative inline-flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={onClick}
        aria-label={ariaLabel || labelText}
        className={`p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#161D27] border border-transparent hover:border-slate-200 dark:hover:border-dark-border transition-all active:scale-95 flex items-center justify-center ${className}`}
      >
        {/* Exact Sidebar Panel Icon */}
        <svg 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="transition-transform duration-200"
        >
          <rect width="18" height="18" x="3" y="3" rx="4" />
          <path d="M9 3v18" />
        </svg>
      </button>

      {/* Tooltip Popup */}
      {isTooltipVisible && (
        <div 
          className={`absolute ${tooltipPositionClass} z-50 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-medium shadow-2xl border border-white/10 pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95 duration-150`}
          role="tooltip"
        >
          <span>{labelText}</span>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-300 bg-white/10 rounded-md border border-white/15 tracking-tight shadow-xs">
            {shortcutText}
          </kbd>
        </div>
      )}
    </div>
  );
};
