
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

// Remove the standalone getMarkerIcon
content = content.replace(/const getMarkerIcon = \([\s\S]*?return L\.divIcon[\s\S]*?};\n/, "");

// Wrap the markers and labels in a single component that has zoom state
const replacement = `const MapContents = ({ onSiteClick }: { onSiteClick: (site: SiteSafetyProfile) => void }) => {
  const [zoom, setZoom] = React.useState(8);
  
  const map = useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
    moveend: () => setZoom(map.getZoom())
  });

  React.useEffect(() => { setZoom(map.getZoom()); }, [map]);

  const getMarkerIcon = (risk: string, currentZoom: number) => {
    let colorClass = "bg-slate-500 shadow-[0_0_30px_rgba(100,116,139,1)]";
    let baseSize = 150;
    let gradient = "radial-gradient(circle, rgba(0,229,255,0.6) 0%, rgba(0,100,255,0.2) 60%, transparent 100%)";
    
    if (risk === "CRITICAL") {
      colorClass = "bg-red-600 shadow-[0_0_50px_rgba(220,38,38,1)]";
      baseSize = 400;
      gradient = "radial-gradient(circle, rgba(220,38,38,0.9) 0%, rgba(234,179,8,0.7) 25%, rgba(34,197,94,0.4) 50%, rgba(6,182,212,0.2) 75%, transparent 100%)";
    } else if (risk === "HIGH") {
      colorClass = "bg-[#FF6B00] shadow-[0_0_40px_rgba(255,107,0,1)]";
      baseSize = 300;
      gradient = "radial-gradient(circle, rgba(234,88,12,0.85) 0%, rgba(234,179,8,0.6) 30%, rgba(6,182,212,0.25) 65%, transparent 100%)";
    } else if (risk === "MEDIUM") {
      colorClass = "bg-[#FFD700] shadow-[0_0_35px_rgba(255,215,0,1)]";
      baseSize = 200;
      gradient = "radial-gradient(circle, rgba(234,179,8,0.8) 0%, rgba(34,197,94,0.5) 40%, rgba(6,182,212,0.2) 70%, transparent 100%)";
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
        <div class="absolute rounded-full pointer-events-none" style="width: \${size}px; height: \${size}px; background: \${gradient}; mix-blend-mode: screen; filter: blur(\${Math.max(15 * scaleFactor, 2)}px); z-index: -1;"></div>
        
        <div class="absolute rounded-full opacity-60 mix-blend-screen \${colorClass} animate-pulse pointer-events-none" style="width: \${48 * coreScale}px; height: \${48 * coreScale}px; filter: blur(\${4 * coreScale}px);"></div>
        <div class="absolute rounded-full opacity-90 mix-blend-screen \${colorClass} pointer-events-none" style="width: \${24 * coreScale}px; height: \${24 * coreScale}px; filter: blur(\${2 * coreScale}px);"></div>
        <div class="absolute border-2 border-white rounded-full \${colorClass.split(" ")[0]} shadow-sm z-10 pointer-events-none" style="width: \${12 * coreScale}px; height: \${12 * coreScale}px;"></div>
      </div>
    \`;
    return L.divIcon({ html, className: "bg-transparent border-none", iconSize: [48, 48], iconAnchor: [24, 24] });
  };

  return (
    <>
      {/* WORLD LEVEL (Zoom < 4) */}
      {zoom < 4 && (
        <>
          {CONTINENTS.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-2xl", "opacity-40")} />)}
          {COUNTRIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-lg", "opacity-80")} />)}
        </>
      )}

      {/* INDIA LEVEL (Zoom 4 to 6) */}
      {zoom >= 4 && zoom < 6 && (
        <>
          {INDIA_STATES.map(s => <Marker key={s.name} position={[s.lat, s.lng]} icon={createLabelIcon(s.name, "text-xl text-yellow-400", "opacity-90")} />)}
          {INDIA_CITIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-sm", "opacity-100", true)} />)}
        </>
      )}

      {/* ASSAM LEVEL (Zoom >= 6) */}
      {zoom >= 6 && (
        <>
          {INDIA_STATES.filter(s => s.name === "ASSAM").map(s => <Marker key={s.name} position={[s.lat, s.lng]} icon={createLabelIcon(s.name, "text-3xl text-emerald-400", "opacity-40")} />)}
          {ASSAM_CITIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-base", "opacity-80", true)} />)}
        </>
      )}

      {/* Site Interactive Markers */}
      {mockSites.map(site => (
        <Marker 
          key={site.id} position={[site.lat || 27.35, site.lng || 95.0]} icon={getMarkerIcon(site.riskLevel, zoom)}
          eventHandlers={{ click: () => onSiteClick(site) }}
        >
          <Tooltip direction="top" offset={[0, -15]} opacity={1} className="dark-tooltip">
            <div className="p-3 min-w-[200px] pointer-events-none">
              <h3 className="font-bold text-sm mb-2 pb-2 border-b border-slate-700 whitespace-nowrap">{site.name}</h3>
              <div className="flex flex-col gap-1.5 text-xs text-slate-300">
                <div className="flex justify-between items-center gap-4">
                  <span>Risk Level</span>
                  <span className={\`font-bold px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider \${
                    site.riskLevel === "CRITICAL" ? "bg-red-500/20 text-red-400" :
                    site.riskLevel === "HIGH" ? "bg-orange-500/20 text-orange-400" :
                    site.riskLevel === "MEDIUM" ? "bg-yellow-500/20 text-yellow-400" :
                    "bg-cyan-500/20 text-cyan-400"
                  }\`}>{site.riskLevel}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>SIF Density</span>
                  <span className="font-mono font-bold text-white">{site.sifDensity}%</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Hazards</span>
                  <span className="font-mono font-bold text-white">{site.sifReports}</span>
                </div>
                <div className="mt-2 text-[9px] text-slate-500 text-center uppercase tracking-widest font-bold">
                  Click to enter control room
                </div>
              </div>
            </div>
          </Tooltip>
        </Marker>
      ))}
    </>
  );
};
`;

// Replace DynamicMapLabels component
content = content.replace(/const DynamicMapLabels = \(\) => {[\s\S]*?^};/m, replacement);

// In RegionalMap.tsx rendering, remove DynamicMapLabels and the old markers loop, and just put MapContents
content = content.replace(/<DynamicMapLabels \/>[\s\S]*?<\/MapContainer>/, "<MapContents onSiteClick={onSiteClick} />\n      </MapContainer>");

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

