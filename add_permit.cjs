const fs = require('fs');
const file = 'src/pages/Analyzer.tsx';
let content = fs.readFileSync(file, 'utf8');

const bannerHtml = `
                    <div className="flex items-center gap-4">
                      {result.classification === 'SIF-Potential' && (
                        <div className="w-4 h-4 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)] animate-pulse" />
                      )}
                      <span className="text-lg font-bold text-slate-900 dark:text-white">{result.classification}</span>
                    </div>
                  </div>

                  {/* Permit-to-Work SIF Risk Gate */}
                  {result.classification === 'SIF-Potential' && (
                    <div className="mt-4 p-4 rounded-xl bg-red-600 border border-red-500 shadow-lg animate-in slide-in-from-top-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <ShieldCheck className="w-8 h-8 text-white shrink-0" />
                          <div>
                            <h4 className="text-white font-black uppercase tracking-wider text-sm flex items-center gap-2">
                              Permit-to-Work Status: <span className="bg-white text-red-600 px-2 py-0.5 rounded text-xs">HELD</span>
                            </h4>
                            <p className="text-red-100 text-xs mt-1 max-w-lg font-medium leading-relaxed">
                              Prahari AI has flagged a critical SIF precursor. The associated work permit for <strong className="text-white">{result.activity}</strong> at <strong className="text-white">{result.location}</strong> is automatically held. Work must not proceed.
                            </p>
                          </div>
                        </div>
                        <button className="whitespace-nowrap px-4 py-2 bg-white text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold transition-colors shadow-sm">
                          Escalate to HSE Lead
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
`;

content = content.replace(
  /<div className="flex items-center gap-4">\s*\{result\.classification === 'SIF-Potential' && \(\s*<div className="w-4 h-4 rounded-full bg-red-500 shadow-\[0_0_10px_rgba\(239,68,68,0\.6\)\] animate-pulse" \/>\s*\)\}\s*<span className="text-lg font-bold text-slate-900 dark:text-white">\{result\.classification\}<\/span>\s*<\/div>\s*<\/div>\s*<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">/m,
  bannerHtml.trimStart()
);

fs.writeFileSync(file, content, 'utf8');
console.log('Done Permit banner');
