
const fs = require("fs");
let content = fs.readFileSync("src/pages/Analytics.tsx", "utf8");

content = content.replace(/trendLabel="vs last quarter"/g, "");

fs.writeFileSync("src/pages/Analytics.tsx", content);

