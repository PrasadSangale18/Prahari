
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

const replacement = `  const getMarkerIcon = (risk: string, currentZoom: number) => {
    let colorClass = "bg-slate-500 shadow-[0_0_30px_rgba(100,116,139,1)]";
    let baseSize = 150;
    
    // Default LOW
    let gradient = "radial-gradient(circle, rgba(22,214,255,0.8) 0%, rgba(43,109,255,0.4) 50%, transparent 100%)";
    
    if (risk === "CRITICAL") {
      colorClass = "bg-red-600 shadow-[0_0_50px_rgba(220,38,38,1)]";
      baseSize = 400;
      gradient = "radial-gradient(circle, rgba(226,31,31,0.95) 0%, rgba(255,77,46,0.9) 15%, rgba(242,225,29,0.8) 35%, rgba(53,224,107,0.6) 55%, rgba(22,214,255,0.4) 75%, rgba(43,109,255,0.1) 90%, transparent 100%)";
    } else if (risk === "HIGH") {
      colorClass = "bg-[#FF6B00] shadow-[0_0_40px_rgba(255,107,0,1)]";
      baseSize = 300;
      gradient = "radial-gradient(circle, rgba(242,225,29,0.9) 0%, rgba(53,224,107,0.7) 30%, rgba(22,214,255,0.5) 60%, rgba(43,109,255,0.2) 85%, transparent 100%)";
    } else if (risk === "MEDIUM") {
      colorClass = "bg-[#FFD700] shadow-[0_0_35px_rgba(255,215,0,1)]";
      baseSize = 200;
      gradient = "radial-gradient(circle, rgba(53,224,107,0.85) 0%, rgba(22,214,255,0.6) 40%, rgba(43,109,255,0.3) 75%, transparent 100%)";
    } else if (risk === "LOW") {
      colorClass = "bg-[#00E5FF] shadow-[0_0_30px_rgba(0,229,255,1)]";
    }

    // Scale the blob size based on zoom, anchored at zoom 8
    const scaleFactor = Math.pow(2, currentZoom - 8);
    const size = Math.max(baseSize * scaleFactor, 10);
    // Center core scales slightly less aggressively to remain visible
    const coreScale = Math.max(Math.pow(1.5, currentZoom - 8), 0.3);

    const html = \`
      <div class="relative flex items-center justify-center cursor-pointer" style="width: 48px; height: 48px;">
        <div class="absolute rounded-full pointer-events-none" style="width: \${size}px; height: \${size}px; background: \${gradient}; mix-blend-mode: normal; opacity: 0.9; filter: blur(\${Math.max(15 * scaleFactor, 2)}px); z-index: -1;"></div>
        
        <div class="absolute rounded-full opacity-60 mix-blend-screen \${colorClass} animate-pulse pointer-events-none" style="width: \${48 * coreScale}px; height: \${48 * coreScale}px; filter: blur(\${4 * coreScale}px);"></div>
        <div class="absolute rounded-full opacity-90 mix-blend-screen \${colorClass} pointer-events-none" style="width: \${24 * coreScale}px; height: \${24 * coreScale}px; filter: blur(\${2 * coreScale}px);"></div>
        <div class="absolute border-2 border-white rounded-full \${colorClass.split(" ")[0]} shadow-sm z-10 pointer-events-none" style="width: \${12 * coreScale}px; height: \${12 * coreScale}px;"></div>
      </div>
    \`;
    return L.divIcon({ html, className: "bg-transparent border-none", iconSize: [48, 48], iconAnchor: [24, 24] });
  };`;

// Use regex to replace the entire old function
content = content.replace(/  const getMarkerIcon = \([\s\S]*?iconAnchor: \[24, 24\] }\);\n  };/, replacement);

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

