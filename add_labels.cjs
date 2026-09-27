const fs = require('fs');
const file = 'src/pages/Analyzer.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace labels with htmlFor
content = content.replace('<label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Site</label>', '<label htmlFor="site-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Site</label>');
content = content.replace('<select \n                    className="w-full bg-slate-50', '<select id="site-select"\n                    className="w-full bg-slate-50');

content = content.replace('<label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Zone</label>', '<label htmlFor="zone-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Zone</label>');
content = content.replace(/<select \s+className="w-full bg-slate-50 dark:bg-\[#0A0F1C\] border border-slate-200 dark:border-slate-700 rounded-lg p-2\.5 text-sm font-medium text-slate-900 dark:text-white"\s+value=\{zone\}/, '<select id="zone-select" \n                    className="w-full bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium text-slate-900 dark:text-white" value={zone}');

content = content.replace('<label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Date</label>', '<label htmlFor="date-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Date</label>');
content = content.replace('<input \n                    type="date" \n                    value={date}', '<input id="date-input" \n                    type="date" \n                    value={date}');

content = content.replace('<label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Time</label>', '<label htmlFor="time-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Time</label>');
content = content.replace('<input \n                    type="time" \n                    value={time}', '<input id="time-input" \n                    type="time" \n                    value={time}');

content = content.replace('<label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Activity</label>', '<label htmlFor="activity-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Activity</label>');
content = content.replace('<input \n                  type="text"\n                  placeholder', '<input id="activity-input"\n                  type="text"\n                  placeholder');

content = content.replace('<label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Report Observation</label>', '<label htmlFor="report-textarea" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Report Observation</label>');
content = content.replace('<textarea \n                value={reportText}', '<textarea id="report-textarea"\n                value={reportText}');

fs.writeFileSync(file, content, 'utf8');
console.log('Done labeling');
