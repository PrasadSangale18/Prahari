
const fs = require("fs");
let content = fs.readFileSync("src/pages/Settings.tsx", "utf8");

content = content.replace(/const renderSecurityContent = \(\) => \([\s\S]*?    <\/div>\n  \);/,
`const renderSecurityContent = () => (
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
  );`);

fs.writeFileSync("src/pages/Settings.tsx", content);

