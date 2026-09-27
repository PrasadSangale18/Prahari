
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

content = content.replace(/const html = \`[\\s\\S]*?<\/div>\\n    \`;/,
`const html = \`
      <div class="relative flex items-center justify-center cursor-pointer" style="width: 48px; height: 48px;">
        <div class="absolute border-[3px] border-white rounded-full \${colorClass.split(" ")[0]} shadow-sm z-10 pointer-events-none" style="width: 16px; height: 16px;"></div>
      </div>
    \`;`);

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

