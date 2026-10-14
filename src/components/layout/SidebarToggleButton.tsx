import React from 'react';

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
  className = '',
  ariaLabel = 'Toggle sidebar'
}) => {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-label={ariaLabel}
      className={`p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#161D27] border border-transparent hover:border-slate-200 dark:hover:border-dark-border transition-all active:scale-95 flex items-center justify-center ${className}`}
    >
      {/* Sidebar Panel Icon */}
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
  );
};
