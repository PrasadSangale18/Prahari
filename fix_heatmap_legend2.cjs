
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

const legendHtml = `
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[400] flex items-center gap-3 bg-[#0B0F19]/90 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700/50 shadow-2xl">
        <span className="text-[10px] font-black text-slate-300 tracking-[0.2em] uppercase">LOW</span>
        <div className="w-48 h-1.5 rounded-full" style={{ background: "linear-gradient(90deg, #1e40af 0%, #06b6d4 25%, #22c55e 50%, #eab308 70%, #f97316 85%, #ef4444 100%)" }}></div>
        <span className="text-[10px] font-black text-slate-300 tracking-[0.2em] uppercase">CRITICAL</span>
      </div>
    </div>`;

content = content.replace("</MapContainer>\\n    </div>", "</MapContainer>\\n" + legendHtml);
fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

