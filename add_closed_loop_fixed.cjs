const fs = require('fs');
const file = 'src/components/reports/ReportDetailModal.tsx';
let content = fs.readFileSync(file, 'utf8');

const newActionControls = `
        {/* Closed-loop Critical Action workflow */}
        <div className="flex flex-col gap-4 pt-4 border-t border-slate-200 dark:border-dark-border">
          {selectedReport.status !== 'Closed' && (
            <div className="bg-slate-50 dark:bg-[#0A0E14] p-4 rounded-xl border border-slate-200 dark:border-dark-border space-y-4">
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Assign Corrective Action
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="action-owner" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Assign To / Owner</label>
                  <select id="action-owner" className="w-full bg-white dark:bg-[#11161D] border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Shift Supervisor (Bagjan)</option>
                    <option>Maintenance Lead</option>
                    <option>Site Safety Officer</option>
                    <option>Operations Manager</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="action-sla" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Resolution SLA</label>
                  <select id="action-sla" className="w-full bg-white dark:bg-[#11161D] border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Due before next shift (12 hrs)</option>
                    <option>Immediate / Stop Work</option>
                    <option>Within 24 Hours</option>
                    <option>Next Maintenance Window</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="action-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Action Taken & Evidence</label>
                <textarea 
                  id="action-input"
                  rows={2}
                  value={actionInput}
                  onChange={(e) => setActionInput(e.target.value)}
                  placeholder="e.g. Rigging equipment quarantined. Tool replaced with certified gear. Crew briefed."
                  className="w-full bg-white dark:bg-[#11161D] border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-orange-500 transition-shadow placeholder-slate-400 dark:placeholder-slate-600 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-white dark:bg-[#11161D] p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <button aria-label="Upload Photo Evidence" className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                  </button>
                  <span className="text-xs text-slate-500 font-medium">Attach Photo Proof (Required for High-Risk)</span>
                </div>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer" required />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Supervisor Verified</span>
                </label>
              </div>
            </div>
          )}

          {selectedReport.status === 'Closed' && selectedReport.actionTaken && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                <ShieldCheck className="w-5 h-5" />
                VERIFIED CLOSED & MITIGATED
              </div>
              <div className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                <span className="font-semibold text-slate-900 dark:text-white">Action Executed:</span> {selectedReport.actionTaken}
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-emerald-700 dark:text-emerald-500/70">
                <span>Owner: Shift Supervisor (Bagjan)</span>
                <span>•</span>
                <span>Evidence Attached: ✅ Yes</span>
                <span>•</span>
                <span>Verified By: Chief HSE Superintendent</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
              <div className="flex items-center gap-2">
                {selectedReport.status !== 'Closed' && (
                  <button
                    onClick={handleDownloadPDF}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF Directive
                  </button>
                )}
              {selectedReport.status !== 'Closed' ? (
                <button
                  onClick={handleAcknowledge}
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white border border-emerald-600 text-xs font-bold transition-colors flex items-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Verify & Close Report
                </button>
              ) : (
                <button
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-dark-cardHover hover:bg-white dark:bg-dark-cardActive text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-dark-border text-xs font-semibold transition-colors flex items-center gap-2"
                >
                  Close Window
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Reporter: {selectedReport.reportedBy || 'HSE Team'}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
`;

const regex = /\{\/\* Action Controls \*\/\}[\s\S]*/;
content = content.replace(regex, newActionControls.trimStart());

fs.writeFileSync(file, content, 'utf8');
console.log('Done replacing Action Controls correctly');
