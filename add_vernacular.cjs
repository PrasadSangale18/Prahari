const fs = require('fs');
const file = 'src/pages/Analyzer.tsx';
let content = fs.readFileSync(file, 'utf8');

const offlineHtml = `
                    <button 
                      onClick={() => setIsRecording(!isRecording)}
                      className={\`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors \${
                        isRecording 
                          ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                          : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20'
                      }\`}
                      title="Supports Hindi, Assamese, and Hinglish. Queues offline when no connectivity."
                    >
                      <Mic className={\`w-3 h-3 \${isRecording ? 'animate-pulse' : ''}\`} />
                      {isRecording ? 'Listening (Vernacular)...' : 'Multilingual Voice (Offline Ready)'}
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                      <Languages className="w-3 h-3" />
                      Eng / Assamese / Hin
                    </button>
`;

content = content.replace(
  /<button \s*onClick=\{\(\) => setIsRecording\(!isRecording\)\}\s*className=\{`px-2\.5 py-1\.5 rounded-md text-\[10px\] font-bold flex items-center gap-1\.5 transition-colors \$\{\s*isRecording \s*\? 'bg-red-500\/10 text-red-500 border border-red-500\/20' \s*: 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'\s*\}`\}\s*>\s*<Mic className="w-3 h-3" \/>\s*\{isRecording \? 'Listening\.\.\.' : 'Voice-to-Text'\}\s*<\/button>/m,
  offlineHtml.trimStart()
);

fs.writeFileSync(file, content, 'utf8');
console.log('Done Vernacular');
