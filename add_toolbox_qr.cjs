const fs = require('fs');
const file = 'src/pages/Dashboard.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add State
content = content.replace(
  "const [isGeneratingTalk, setIsGeneratingTalk] = useState(false);",
  "const [isGeneratingTalk, setIsGeneratingTalk] = useState(false);\n  const [toolboxMode, setToolboxMode] = useState<'view' | 'send'>('view');"
);

// 2. Reset mode on open
content = content.replace(
  "setIsGeneratingTalk(true);",
  "setIsGeneratingTalk(true);\n    setToolboxMode('view');"
);

// 3. Add QR Icon import if missing
if (!content.includes('QrCode')) {
  content = content.replace("import { Play, AlertOctagon,", "import { Play, AlertOctagon, QrCode, Users, FileCheck,");
}

// 4. Update the Modal content
const newModalContent = `
              <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                {isGeneratingTalk ? (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-500 space-y-4">
                    <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin"></div>
                    <p className="text-sm font-bold animate-pulse">Prahari AI is analyzing yesterday's SIF precursors...</p>
                  </div>
                ) : toolboxTalk ? (
                  <div className="space-y-6 animate-in slide-in-from-bottom-4">
                    
                    {toolboxMode === 'view' ? (
                      <>
                        <div className="flex items-center justify-between">
                          <h2 className="text-2xl font-black text-slate-900 dark:text-white">{toolboxTalk.title}</h2>
                          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold font-mono text-xs rounded-full border border-emerald-500/20">{toolboxTalk.duration}</span>
                        </div>
                        <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 whitespace-pre-wrap">
                          {toolboxTalk.speech}
                        </div>
                        <div className="pt-6 border-t border-slate-200 dark:border-dark-border flex justify-end gap-3">
                          <button onClick={() => setToolboxMode('send')} className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-bold rounded-xl shadow-lg transition-transform hover:-translate-y-0.5">
                            <QrCode className="w-5 h-5" />
                            Deliver to Crew & Collect Acknowledgement
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          {/* QR Code Column */}
                          <div className="flex-shrink-0 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-[#0A0E14] border border-slate-200 dark:border-slate-800 rounded-xl">
                            <div className="w-48 h-48 bg-white p-2 rounded-xl shadow-sm mb-4 relative flex items-center justify-center">
                              {/* Mock QR Code Pattern */}
                              <div className="grid grid-cols-6 grid-rows-6 gap-1 w-full h-full opacity-80">
                                {Array.from({length: 36}).map((_, i) => (
                                  <div key={i} className={\`bg-slate-900 rounded-sm \${Math.random() > 0.4 ? 'opacity-100' : 'opacity-0'}\`}></div>
                                ))}
                                <div className="absolute top-2 left-2 w-10 h-10 border-4 border-slate-900 rounded"></div>
                                <div className="absolute top-2 right-2 w-10 h-10 border-4 border-slate-900 rounded"></div>
                                <div className="absolute bottom-2 left-2 w-10 h-10 border-4 border-slate-900 rounded"></div>
                              </div>
                            </div>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Scan to Acknowledge</p>
                            <p className="text-xs text-slate-500 mt-1 text-center">Crew must scan this QR with their Prahari Mobile App.</p>
                          </div>
                          
                          {/* Status Column */}
                          <div className="flex-1 space-y-4">
                            <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                              <h4 className="text-sm font-bold text-orange-600 dark:text-orange-400 mb-2 flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                Live Acknowledgement Status
                              </h4>
                              <div className="flex items-end gap-2 mb-2">
                                <span className="text-3xl font-black text-slate-900 dark:text-white">12</span>
                                <span className="text-sm font-medium text-slate-500 mb-1">/ 15 Crew Briefed</span>
                              </div>
                              <div className="w-full bg-orange-500/20 rounded-full h-2">
                                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                              </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-[#0A0E14] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Missing Acknowledgements</h4>
                              <ul className="space-y-2">
                                {['Ramesh Kumar (Rigger)', 'Sanjay Bora (Mechanic)', 'Dilip Das (Contractor)'].map(name => (
                                  <li key={name} className="flex items-center justify-between text-sm">
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">{name}</span>
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/10 text-red-500 border border-red-500/20 uppercase tracking-wider">Unverified</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex gap-3 items-start">
                              <FileCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                              <div>
                                <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Comprehension Question Active</h4>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Crew must correctly answer: <span className="italic font-medium text-slate-800 dark:text-slate-200">"What is mandatory before stepping onto a platform today?"</span> to complete sign-off.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="pt-4 border-t border-slate-200 dark:border-dark-border flex justify-between items-center">
                          <button onClick={() => setToolboxMode('view')} className="text-sm font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                            Back to Talk Text
                          </button>
                          <button onClick={() => setIsToolboxModalOpen(false)} className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">
                            Complete Briefing
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                ) : null}
              </div>
`;

const regex = /<div className="p-6 overflow-y-auto flex-1 custom-scrollbar">[\s\S]*?(?=<\/div>\r?\n\s*<\/div>\r?\n\s*<\/div>\r?\n\s*, document\.body\)}|<\/div>\n\s*<\/div>\n\s*<\/div>\n\s*, document\.body\)})/;
content = content.replace(regex, newModalContent.trimStart() + '\n            ');

fs.writeFileSync(file, content, 'utf8');
console.log('Done Toolbox Update');
