
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");
content = content.replace(/{\/\* Site Interactive Markers \*\/}}/g, "{/* Site Interactive Markers */}");
fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

