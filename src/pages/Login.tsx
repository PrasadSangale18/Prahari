import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSafety } from '../context/SafetyContext';
import { Lock, Mail, ShieldAlert, ArrowRight, Building2, Sparkles, Eye, EyeOff } from 'lucide-react';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useSafety();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showLegal, setShowLegal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await login(email, password);
    setIsLoading(false);
    if (success) {
      navigate('/');
    }
  };

  const handleDemoFill = () => {
    setEmail('prasadsangale@oilindia.in');
    setPassword('oil-hse-secure-2026');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080B10] flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans selection:bg-orange-600/30">
      {/* Background industrial glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-3xl p-8 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-500">
        
        {/* Header Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative flex items-center justify-center">
              <svg width="60" height="60" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                <defs>
                  <linearGradient id="loginLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                </defs>
                <path d="M20 3L35 9.5V22C35 29.5 28.5 35 20 37C11.5 35 5 29.5 5 22V9.5L20 3Z" fill="url(#loginLogoGrad)" />
                <path d="M20 7L31 11.5V21.5C31 27.5 26 31.5 20 33C14 31.5 9 27.5 9 21.5V11.5L20 7Z" className="fill-white dark:fill-[#11161D]" />
                <path d="M20 11L26 13.5V20.5C26 24.5 23.5 27.5 20 29C16.5 27.5 14 24.5 14 20.5V13.5L20 11Z" fill="url(#loginLogoGrad)" />
                <circle cx="20" cy="18" r="2.5" className="fill-white" />
                <path d="M20 23V25" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-black tracking-widest text-slate-900 dark:text-white font-mono">Prahari</h1>
          <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mt-1">AI-Powered Safety Intelligence</p>
          <div className="mt-4 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border flex items-center gap-2">
            <Building2 className="w-3 h-3 text-amber-500" />
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Oil India Limited Enterprise HSE</span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Work Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hse.officer@oilindia.in"
                className="w-full bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border focus:border-orange-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-all font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Security Token / Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="************"
                className="w-full bg-white dark:bg-[#0D1117] border border-slate-200 dark:border-dark-border focus:border-orange-500 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-orange-500 transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-slate-200 dark:border-dark-border bg-white dark:bg-[#0D1117] text-orange-500 focus:ring-0" />
              <span>Remember session</span>
            </label>
            <button
              type="button"
              onClick={handleDemoFill}
              className="text-orange-500 hover:text-orange-600 font-semibold underline underline-offset-2 transition-colors"
            >
              Autofill Demo Account
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Sign In to Console
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};


