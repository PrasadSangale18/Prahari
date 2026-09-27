
const fs = require("fs");
let content = fs.readFileSync("src/pages/Reports.tsx", "utf8");

const widgetHtml = `{/* Control Effectiveness Widget */}
        <div className="bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm dark:shadow-2xl">
          <div className="flex justify-between items-center mb-5 px-1">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-300 tracking-[0.15em] uppercase">Control Effectiveness</h3>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-500/80">Corrective actions</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="bg-slate-50 dark:bg-[#111620] border border-slate-200 dark:border-slate-800/60 rounded-xl p-4 flex flex-col">
              <div className="text-3xl font-black text-orange-600 dark:text-orange-500 tracking-tight mb-3">43</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Open Now</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Priority control actions</div>
            </div>
            {/* Card 2 */}
            <div className="bg-slate-50 dark:bg-[#111620] border border-slate-200 dark:border-slate-800/60 rounded-xl p-4 flex flex-col">
              <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-3">31</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">In Review</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Owner assigned</div>
            </div>
            {/* Card 3 */}
            <div className="bg-slate-50 dark:bg-[#111620] border border-slate-200 dark:border-slate-800/60 rounded-xl p-4 flex flex-col">
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight mb-3">62</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Closed this month</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">Verified locally</div>
            </div>
            {/* Card 4 */}
            <div className="bg-slate-50 dark:bg-[#111620] border border-slate-200 dark:border-slate-800/60 rounded-xl p-4 flex flex-col justify-between">
              <div className="text-xs text-slate-700 dark:text-slate-300 font-medium mb-3">Overall closure rate</div>
              <div className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">46%</div>
            </div>
          </div>
        </div>

        {/* Search & Multi-Filter Bar */}`;

content = content.replace("{/* Search & Multi-Filter Bar */}", widgetHtml);
fs.writeFileSync("src/pages/Reports.tsx", content);

