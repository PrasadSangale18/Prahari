
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

const target = `{CONTINENTS.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-sm font-black tracking-[0.3em] text-slate-300/40 uppercase")} />)}`;
content = content.replace(target, "");

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

