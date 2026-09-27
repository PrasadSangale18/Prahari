
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

const oldCreateLabelIconRegex = /const createLabelIcon = \([\s\S]*?iconAnchor: \[isCity \? 0 : 100, 15\]\n  }\);\n};/;

const newCreateLabelIcon = `const createLabelIcon = (name: string, classes: string, isCity = false) => {
  return L.divIcon({
    html: \\\`<div class="\\\${classes} whitespace-nowrap drop-shadow-md" style="text-shadow: 0px 1px 3px rgba(0,0,0,0.8), 0px 2px 8px rgba(0,0,0,0.6);"><div class="flex items-center gap-1.5">\\\${isCity ? '<div class="w-1.5 h-1.5 rounded-full bg-white shadow-sm border border-slate-300"></div>' : ''}\\\${name}</div></div>\\\`,
    className: "bg-transparent border-none pointer-events-none",
    iconSize: [200, 30],
    iconAnchor: [isCity ? 0 : 100, 15]
  });
};`;

content = content.replace(oldCreateLabelIconRegex, newCreateLabelIcon);

const oldRenderBlockRegex = /{\/\* WORLD LEVEL[\s\S]*?{\/\* Site Interactive Markers \*\//;

const newRenderBlock = `{/* WORLD LEVEL (Zoom < 4) */}
      {zoom < 4 && (
        <>
          {CONTINENTS.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-sm font-black tracking-[0.3em] text-slate-300/40 uppercase")} />)}
          {COUNTRIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-[10px] font-bold tracking-[0.2em] text-slate-200/70 uppercase")} />)}
        </>
      )}

      {/* INDIA LEVEL (Zoom 4 to 6) */}
      {zoom >= 4 && zoom < 6 && (
        <>
          {INDIA_STATES.map(s => <Marker key={s.name} position={[s.lat, s.lng]} icon={createLabelIcon(s.name, "text-[9px] font-bold tracking-[0.2em] text-yellow-500/60 uppercase")} />)}
          {INDIA_CITIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-[10px] font-medium text-white/90", true)} />)}
        </>
      )}

      {/* ASSAM LEVEL (Zoom >= 6) */}
      {zoom >= 6 && (
        <>
          {INDIA_STATES.filter(s => s.name === "ASSAM").map(s => <Marker key={s.name} position={[s.lat, s.lng]} icon={createLabelIcon(s.name, "text-2xl font-black tracking-[0.3em] text-emerald-500/20 uppercase")} />)}
          {ASSAM_CITIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-[11px] font-medium text-white", true)} />)}
        </>
      )}

      {/* Site Interactive Markers */}`;

content = content.replace(oldRenderBlockRegex, newRenderBlock);

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

