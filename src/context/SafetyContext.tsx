import React, { createContext, useContext, useState, useEffect } from 'react';
import { SafetyReport } from '../types/safety';
import { mockReports } from '../data/mockReports';

interface User {
  name: string;
  email: string;
  role: string;
  badgeId: string;
  department: string;
  site: string;
}

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface SystemSettings {
  sifConfidence: number;
  strictIogp: boolean;
  autoSwa: boolean;
  smsBroadcast: boolean;
  execEmails: boolean;
  dailyDigest: boolean;
  cctvVision: boolean;
  droneIntegration: boolean;
  wearableSync: boolean;
  requireMfa: boolean;
  strictAudit: boolean;
}

interface SafetyContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  systemSettings: SystemSettings;
  setSystemSettings: React.Dispatch<React.SetStateAction<SystemSettings>>;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  selectedReport: SafetyReport | null;
  setSelectedReport: (report: SafetyReport | null) => void;
  timeframe: string;
  setTimeframe: (tf: string) => void;
  toasts: ToastItem[];
  addToast: (title: string, message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  unreadAlertCount: number;
  refreshTrigger: number;
  triggerRefresh: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const SafetyContext = createContext<SafetyContextType | undefined>(undefined);

export const SafetyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('prahari_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    sifConfidence: 99,
    strictIogp: true,
    autoSwa: true,
    smsBroadcast: true,
    execEmails: false,
    dailyDigest: true,
    cctvVision: true,
    droneIntegration: false,
    wearableSync: true,
    requireMfa: true,
    strictAudit: true
  });

  const [selectedReport, setSelectedReport] = useState<SafetyReport | null>(null);
  const [timeframe, setTimeframe] = useState<string>('30d');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [unreadAlertCount] = useState<number>(3);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  const login = (email: string, _pass: string): boolean => {
    const newUser = {
      name: email.toLowerCase() === 'prasadsangale@oilindia.in' ? 'Prasad Sangale' : (email.split('@')[0].toUpperCase() || 'Prasad Sangale'),
      email: email,
      role: 'Chief HSE Superintendent',
      badgeId: 'OIL-HSE-4491',
      department: 'HSE & Process Risk Management',
      site: 'Duliajan Headquarters'
    };
    setUser(newUser);
    localStorage.setItem('prahari_user', JSON.stringify(newUser));
    addToast('Authenticated', 'Welcome back to Prahari Intelligence Console.', 'success');
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('prahari_user');
  };

  const addToast = (title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <SafetyContext.Provider
      value={{
        user,
        setUser,
        systemSettings,
        setSystemSettings,
        login,
        logout,
        selectedReport,
        setSelectedReport,
        timeframe,
        setTimeframe,
        toasts,
        addToast,
        removeToast,
        unreadAlertCount,
        refreshTrigger,
        triggerRefresh,
        isDarkMode,
        toggleDarkMode
      }}
    >
      {children}
    </SafetyContext.Provider>
  );
};

export const useSafety = () => {
  const context = useContext(SafetyContext);
  if (!context) {
    throw new Error('useSafety must be used within a SafetyProvider');
  }
  return context;
};

