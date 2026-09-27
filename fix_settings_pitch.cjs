
const fs = require("fs");
let content = fs.readFileSync("src/pages/Settings.tsx", "utf8").replace(/\r\n/g, "\n");

// AI Configuration
content = content.replace(/<div className="h-px bg-slate-200 dark:bg-slate-800" \/>\n        <div className="flex items-center justify-between">\n          <div>\n            <h4 className="text-slate-900 dark:text-white font-medium">Strict IOGP Life-Saving Rules Enforcement<\/h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400">Map all hazards explicitly to IOGP categories.<\/p>\n          <\/div>\n          <Toggle value={settingsData.strictIogp} onChange={\(v\) => setSettingsData\({...settingsData, strictIogp: v}\)} \/>\n        <\/div>/, "");

// Notifications
content = content.replace(/<div className="h-px bg-slate-200 dark:bg-slate-800" \/>\n        <div className="flex items-center justify-between">\n          <div>\n            <h4 className="text-slate-900 dark:text-white font-medium">Executive Email Alerts<\/h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400">Daily summary sent to management.<\/p>\n          <\/div>\n          <Toggle value={settingsData.execEmails} onChange={\(v\) => setSettingsData\({...settingsData, execEmails: v}\)} \/>\n        <\/div>\n        <div className="h-px bg-slate-200 dark:bg-slate-800" \/>\n        <div className="flex items-center justify-between">\n          <div>\n            <h4 className="text-slate-900 dark:text-white font-medium">Daily Morning Intelligence Digest<\/h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400">Receive an AI-summarized report at 06:00 AM.<\/p>\n          <\/div>\n          <Toggle value={settingsData.dailyDigest} onChange={\(v\) => setSettingsData\({...settingsData, dailyDigest: v}\)} \/>\n        <\/div>/, "");

// Telemetry
content = content.replace(/<div className="h-px bg-slate-200 dark:bg-slate-800" \/>\n        <div className="flex items-center justify-between">\n          <div>\n            <h4 className="text-slate-900 dark:text-white font-medium">Drone Surveillance Integration<\/h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400">Ingest aerial thermal maps.<\/p>\n          <\/div>\n          <Toggle value={settingsData.droneIntegration} onChange={\(v\) => setSettingsData\({...settingsData, droneIntegration: v}\)} \/>\n        <\/div>/, "");

// Security
content = content.replace(/<div className="flex items-center justify-between pt-2">\n          <div>\n            <h4 className="text-slate-900 dark:text-white font-medium">Require Multi-Factor Authentication \(MFA\)<\/h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400">Enforce MFA for all users.<\/p>\n          <\/div>\n          <Toggle value={settingsData.requireMfa} onChange={\(v\) => setSettingsData\({...settingsData, requireMfa: v}\)} \/>\n        <\/div>\n        <div className="h-px bg-slate-200 dark:bg-slate-800" \/>\n        <div className="flex items-center justify-between">\n          <div>\n            <h4 className="text-slate-900 dark:text-white font-medium">Idle Session Timeout<\/h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400">Log out users after inactivity.<\/p>\n          <\/div>\n          <select className="bg-white dark:bg-\\[#0A0F1C\\] border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-1 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500">\n            <option>15 minutes<\/option>\n            <option>30 minutes<\/option>\n            <option>1 hour<\/option>\n          <\/select>\n        <\/div>/,
`<div className="flex items-center justify-between pt-2">
          <div>
            <h4 className="text-slate-900 dark:text-white font-medium">Strict Audit Logging</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Maintain a permanent, legal record of all system access, AI alerts, and configuration changes.</p>
          </div>
          <Toggle value={settingsData.requireMfa || true} onChange={(v) => setSettingsData({...settingsData, requireMfa: v})} />
        </div>`);

fs.writeFileSync("src/pages/Settings.tsx", content);

