
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

content = content.replace(/html: \\\`.*?\\\`,/g, "html: `\\n      <div class=\"${classes} whitespace-nowrap drop-shadow-md\" style=\"text-shadow: 0px 1px 3px rgba(0,0,0,0.8), 0px 2px 8px rgba(0,0,0,0.6);\">\\n        <div class=\"flex items-center gap-1.5\">\\n          ${isCity ? \"<div class=\\\"w-1.5 h-1.5 rounded-full bg-white shadow-sm border border-slate-300\\\"></div>\" : \"\"}\\n          ${name}\\n        </div>\\n      </div>`,");

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

