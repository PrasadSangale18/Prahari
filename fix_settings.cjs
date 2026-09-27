
const fs = require("fs");
let content = fs.readFileSync("src/pages/Settings.tsx", "utf8");

content = content.replace(/Security & Audit/g, "Security");

fs.writeFileSync("src/pages/Settings.tsx", content);

