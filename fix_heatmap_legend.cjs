
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

// 1. Add the legend overlay
const legendHtml = `
      {/* Map Content */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[400] flex items-center gap-3 bg-[#0B0F19]/90 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700/50 shadow-2xl">
        <span className="text-[10px] font-black text-slate-300 tracking-[0.2em] uppercase">LOW</span>
        <div className="w-48 h-1.5 rounded-full" style={{ background: "linear-gradient(90deg, #1e40af 0%, #06b6d4 25%, #22c55e 50%, #eab308 70%, #f97316 85%, #ef4444 100%)" }}></div>
        <span className="text-[10px] font-black text-slate-300 tracking-[0.2em] uppercase">CRITICAL</span>
      </div>`;

content = content.replace("{/* Map Content */}", legendHtml);

// 2. Restore the blobs to have the actual thermal gradient
let oldIconBlock = content.match(/const getMarkerIcon = \([\s\S]*?return L\.divIcon/)[0];

const newIconBlock = `const getMarkerIcon = (risk: string, currentZoom: number) => {
    let colorClass = "bg-slate-500";
    let baseSize = 150;
    
    // Thermal gradient definitions
    let gradient = "radial-gradient(circle, rgba(6,182,212,0.8) 0%, rgba(30,64,175,0.4) 50%, transparent 100%)";
    
    if (risk === "CRITICAL") {
      colorClass = "bg-[#ef4444]";
      baseSize = 400;
      gradient = "radial-gradient(circle, rgba(239,68,68,0.95) 0%, rgba(249,115,22,0.85) 15%, rgba(234,179,8,0.7) 35%, rgba(34,197,94,0.5) 55%, rgba(6,182,212,0.3) 75%, rgba(30,64,175,0.1) 90%, transparent 100%)";
    } else if (risk === "HIGH") {
      colorClass = "bg-[#f97316]";
      baseSize = 300;
      gradient = "radial-gradient(circle, rgba(249,115,22,0.9) 0%, rgba(234,179,8,0.8) 20%, rgba(34,197,94,0.6) 45%, rgba(6,182,212,0.4) 70%, rgba(30,64,175,0.15) 90%, transparent 100%)";
    } else if (risk === "MEDIUM") {
      colorClass = "bg-[#22c55e]";
      baseSize = 200;
      gradient = "radial-gradient(circle, rgba(34,197,94,0.85) 0%, rgba(6,182,212,0.6) 40%, rgba(30,64,175,0.3) 75%, transparent 100%)";
    } else if (risk === "LOW") {
      colorClass = "bg-[#06b6d4]";
    }

    // Scale the blob size based on zoom, anchored at zoom 8
    const scaleFactor = Math.pow(2, currentZoom - 8);
    const size = Math.max(baseSize * scaleFactor, 10);
    // Center core scales slightly less aggressively to remain visible
    const coreScale = Math.max(Math.pow(1.5, currentZoom - 8), 0.3);

    const html = \`
      <div class="relative flex items-center justify-center cursor-pointer" style="width: 48px; height: 48px;">
        <div class="absolute rounded-full pointer-events-none" style="width: \${size}px; height: \${size}px; background: \${gradient}; mix-blend-mode: normal; opacity: 0.9; filter: blur(\${Math.max(15 * scaleFactor, 2)}px); z-index: -1;"></div>
        <div class="absolute border-2 border-white rounded-full \${colorClass.split(" ")[0]} shadow-[0_0_15px_currentColor] z-10 pointer-events-none" style="width: \${12 * coreScale}px; height: \${12 * coreScale}px; color: \${colorClass.replace("bg-", "")}"></div>
      </div>
    \`;
    return L.divIcon`;

content = content.replace(oldIconBlock, newIconBlock);

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

