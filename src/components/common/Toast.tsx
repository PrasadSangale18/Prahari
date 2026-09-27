import React from 'react';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { useSafety } from '../../context/SafetyContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useSafety();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
          error: <XCircle className="w-5 h-5 text-red-400 shrink-0" />,
          info: <Info className="w-5 h-5 text-blue-400 shrink-0" />
        };

        const borderStyles = {
          success: 'border-emerald-500/30 bg-emerald-50 dark:bg-[#0E1B17]',
          warning: 'border-amber-500/30 bg-amber-50 dark:bg-[#1F180B]',
          error: 'border-red-500/30 bg-red-50 dark:bg-[#1F0E0E]',
          info: 'border-blue-500/30 bg-blue-50 dark:bg-[#0F172A]'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-xl transition-all duration-200 ${borderStyles[toast.type]}`}
          >
            {icons[toast.type]}
            <div className="flex-1 text-sm">
              <p className="font-semibold text-slate-900 dark:text-white tracking-wide">{toast.title}</p>
              <p className="text-slate-700 dark:text-slate-300 text-xs mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:text-white p-1 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
