import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, children }) => {
  return (
    <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
      <div className="flex-1">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
          {title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      </div>
      
      {/* Right Side Actions/Widgets */}
      {children && (
        <div className="flex-shrink-0 flex items-center justify-end gap-3 w-full lg:w-auto mt-4 lg:mt-0">
          {children}
        </div>
      )}
    </div>
  );
};
