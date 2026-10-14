import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, User, Cpu, Bell, Shield, Radio } from 'lucide-react';
import { mockSites } from '../data/mockSites';
import { useSafety } from '../context/SafetyContext';

const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => {
  return (
    <button 
      onClick={() => onChange(!value)}
      className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${value ? 'bg-emerald-500/20' : 'bg-slate-200 dark:bg-slate-700'}`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 ${value ? 'right-1 bg-emerald-500' : 'left-1 bg-slate-400 dark:bg-slate-400'}`} />
    </button>
  );
};

const ConfidenceSlider = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => {
  const percent = ((value - 50) / (99 - 50)) * 100;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center group cursor-pointer">
        <input 
          type="range" 
          min="50" 
          max="99" 
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" 
        />
        <div 
          className="absolute h-full bg-emerald-500 rounded-full z-0 pointer-events-none" 
          style={{ width: `${percent}%` }}
        />
        <div 
          className="absolute w-4 h-4 bg-emerald-500 rounded-full shadow border-2 border-white dark:border-slate-800 z-10 pointer-events-none group-active:scale-110 transition-transform" 
          style={{ left: `calc(${percent}% - 8px)` }}
        />
      </div>
      <span className="text-emerald-500 dark:text-emerald-400 font-mono w-10 text-right font-medium">{value}%</span>
    </div>
  );
};

export const Settings = () => {
  const navigate = useNavigate();
  const { user, setUser, systemSettings, setSystemSettings, addToast } = useSafety();
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: user?.name || 'Prasad Sangale',
    email: user?.email || 'prasadsangale@oilindia.in',
    department: user?.department || 'HSE & Process Risk Management',
    role: user?.role || 'Chief HSE Superintendent',
    site: user?.site || 'Duliajan Central Processing Facility (OIL-DJN-CPF)'
  });
  
  const [settingsData, setSettingsData] = useState(systemSettings);

  const handleSave = () => {
    const updatedUser = {
      name: formData.name.trim() || 'Prasad Sangale',
      email: formData.email.trim() || 'prasadsangale@oilindia.in',
      department: formData.department.trim() || 'HSE & Process Risk Management',
      role: formData.role || 'Chief HSE Superintendent',
      badgeId: user?.badgeId || 'OIL-HSE-8834',
      site: formData.site || 'Duliajan Central Processing Facility (OIL-DJN-CPF)'
    };

    setUser(updatedUser);
    try {
      localStorage.setItem('prahari_user', JSON.stringify(updatedUser));
    } catch {
      // ignore
    }

    setSystemSettings(settingsData);
    addToast('Settings Saved', 'Your preferences have been saved successfully.', 'success');
    navigate('/');
  };

  const tabs = [
    { id: 'profile', label: 'HSE Profile', icon: User },
    { id: 'ai', label: 'AI Configuration', icon: Cpu },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'telemetry', label: 'Telemetry & Sensors', icon: Radio },
    { id: 'security', label: 'Security', icon: Shield }
  ] as const;

  const renderProfileContent = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
          <input 
            type="text" 
            className="w-full bg-white dark:bg-[#0A0F1C] border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
          <input 
            type="email" 
            className="w-full bg-white dark:bg-[#0A0F1C] border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Department</label>
          <input 
            type="text" 
            className="w-full bg-white dark:bg-[#0A0F1C] border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500" 
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Access Profile</label>
          <select 
            className="w-full bg-white dark:bg-[#0A0F1C] border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500" 
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="safety-officer">Safety Officer</option>
            <option value="site-manager">Site Manager</option>
            <option value="administrator">Administrator</option>
            <option value="Chief HSE Superintendent">Chief HSE Superintendent</option>
          </select>
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Primary Site Assignment</label>
          <select 
            className="w-full bg-white dark:bg-[#0A0F1C] border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
            value={formData.site}
            onChange={(e) => setFormData({...formData, site: e.target.value})}
          >
            {mockSites.map(site => (
              <option key={site.id} value={`${site.name} (${site.code})`}>{site.name} ({site.code})</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const renderAIContent = () => (
    <div className="space-y-6">
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">SIF Classification Confidence Gate</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Minimum AI confidence required to flag an event as SIF.</p>
          </div>
          <ConfidenceSlider value={settingsData.sifConfidence} onChange={(v) => setSettingsData({...settingsData, sifConfidence: v})} />
        </div>
        
        <div className="h-px bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">Automated Stop Work Authority (SWA)</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">AI can trigger SWA notifications for CRITICAL risks.</p>
          </div>
          <Toggle value={settingsData.autoSwa} onChange={(v) => setSettingsData({...settingsData, autoSwa: v})} />
        </div>
      </div>
    </div>
  );

  const renderNotificationsContent = () => (
    <div className="space-y-6">
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">Critical SIF SMS Broadcast</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Immediate SMS alerts for HIGH/CRITICAL events.</p>
          </div>
          <Toggle value={settingsData.smsBroadcast} onChange={(v) => setSettingsData({...settingsData, smsBroadcast: v})} />
        </div>
      </div>
    </div>
  );

  const renderTelemetryContent = () => (
    <div className="space-y-6">
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">CCTV Vision AI Analytics</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Process live feeds for PPE compliance and slip/trip hazards.</p>
          </div>
          <Toggle value={settingsData.cctvVision} onChange={(v) => setSettingsData({...settingsData, cctvVision: v})} />
        </div>
        
        <div className="h-px bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">Wearable H2S/LEL Monitors</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Sync live data from worker gas detectors.</p>
          </div>
          <Toggle value={settingsData.wearableSync} onChange={(v) => setSettingsData({...settingsData, wearableSync: v})} />
        </div>
      </div>
    </div>
  );

  const renderSecurityContent = () => (
    <div className="space-y-6">
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          <div className="p-3 bg-white dark:bg-[#0A0F1C] rounded-lg border border-slate-200 dark:border-slate-700/50">
            <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Auth Protocol</div>
            <div className="text-emerald-600 dark:text-emerald-400 font-mono text-sm">OAuth 2.0 / SAML</div>
          </div>
          <div className="p-3 bg-white dark:bg-[#0A0F1C] rounded-lg border border-slate-200 dark:border-slate-700/50">
            <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Session Security</div>
            <div className="text-emerald-600 dark:text-emerald-400 font-mono text-sm">AES-256 Encrypted</div>
          </div>
          <div className="p-3 bg-white dark:bg-[#0A0F1C] rounded-lg border border-slate-200 dark:border-slate-700/50">
            <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Compliance</div>
            <div className="text-emerald-600 dark:text-emerald-400 font-mono text-sm">ISO 27001 Ready</div>
          </div>
        </div>
        <div className="h-px bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center justify-between pt-2">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">Strict Audit Logging</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Permanent legal record of exactly who logged in, what AI alerts were triggered, and configuration changes.</p>
          </div>
          <Toggle value={settingsData.strictAudit} onChange={(v) => setSettingsData({...settingsData, strictAudit: v})} />
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileContent();
      case 'ai': return renderAIContent();
      case 'notifications': return renderNotificationsContent();
      case 'telemetry': return renderTelemetryContent();
      case 'security': return renderSecurityContent();
      default: return renderProfileContent();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
            Manage your Prahari preferences, AI parameters, and telemetry integrations.
          </p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          SAVE CHANGES
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-64 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1">
          <div className="bg-white dark:bg-[#080B10] rounded-2xl border border-slate-200 dark:border-slate-700/50 p-6 md:p-8 min-h-[500px] shadow-sm">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
              {tabs.find(t => t.id === activeTab) && (
                <>
                  {React.createElement(tabs.find(t => t.id === activeTab)!.icon, { className: "w-6 h-6 text-emerald-500 dark:text-emerald-400" })}
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-wide">
                    {tabs.find(t => t.id === activeTab)?.label.toUpperCase()}
                  </h2>
                </>
              )}
            </div>
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
