
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

let startIdx = content.indexOf("const html = `");
let endIdx = content.indexOf("return L.divIcon", startIdx);

if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) +
`const html = \`
      <div class="relative flex items-center justify-center cursor-pointer" style="width: 48px; height: 48px;">
        <div class="absolute border-[3px] border-white rounded-full \${colorClass.split(" ")[0]} shadow-[0_0_15px_currentColor] z-10 pointer-events-none" style="width: 16px; height: 16px; color: \${colorClass.split(" ")[0].replace("bg-", "")}"></div>
      </div>
    \`;\n    ` + content.substring(endIdx);
  fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);
  console.log("Replaced!");
} else {
  console.log("Not found.");
}

