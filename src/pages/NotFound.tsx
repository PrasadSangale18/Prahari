import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertOctagon, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080B10] flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/20">
            <AlertOctagon className="w-10 h-10 text-orange-500" />
          </div>
        </div>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">404 - SYSTEM NOT FOUND</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          The requested enterprise module or dashboard endpoint could not be located in the Prahari Intelligence system.
        </p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 bg-white dark:bg-[#0D1117] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};
