const fs = require('fs');
const file = 'src/pages/Analyzer.tsx';
let content = fs.readFileSync(file, 'utf8');

const newButton = `
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={handleSubmitReport}
                      className="flex-1 py-3.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold tracking-wide shadow-md transition-all flex items-center justify-center gap-2 group"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Submit Final Report
                    </button>
                    <button 
                      onClick={() => addToast('SWA Initiated', 'Stop Work Authority has been triggered across the site.', 'warning')}
                      className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold tracking-wide shadow-md shadow-red-500/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <AlertTriangle className="w-5 h-5" /> 
                      Stop Work (SWA)
                    </button>
                  </div>
`;

const regex = /<button \s*onClick=\{handleSubmitReport\}\s*className="w-full py-3\.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold tracking-wide shadow-md transition-all flex items-center justify-center gap-2 group"\s*>\s*<CheckCircle2 className="w-5 h-5" \/>\s*<span>Submit Final Report<\/span>\s*<\/button>/;

content = content.replace(regex, newButton.trimStart());

fs.writeFileSync(file, content, 'utf8');
console.log('Done SWA button');

