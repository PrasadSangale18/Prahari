
const fs = require("fs");
let content = fs.readFileSync("src/components/layout/Navbar.tsx", "utf8");

// Remove Account button
content = content.replace(/<button[\\s\\S]*?<User className="w-4 h-4 text-slate-400" \/>\\s*Account\\s*<\/button>/m, "");

// Remove Security & Permissions button
content = content.replace(/<button[\\s\\S]*?<ShieldCheck className="w-4 h-4 text-slate-400" \/>\\s*Security & Permissions\\s*<\/button>/m, "");

fs.writeFileSync("src/components/layout/Navbar.tsx", content);

