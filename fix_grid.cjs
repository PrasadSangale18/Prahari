
const fs = require("fs");
let content = fs.readFileSync("src/pages/Heatmap.tsx", "utf8");

content = content.replace("<div className=\"grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-[500px]\">", "<div className={`grid grid-cols-1 ${viewMode === \"GENERATOR\" ? \"lg:grid-cols-1\" : \"lg:grid-cols-3\"} gap-6 h-full min-h-[500px]`}>");

content = content.replace("<div className=\"lg:col-span-2 flex flex-col gap-4\">", "<div className={`${viewMode === \"GENERATOR\" ? \"lg:col-span-1\" : \"lg:col-span-2\"} flex flex-col gap-4`}>");

content = content.replace("{/* Right Col: Inspector */}\n        <div className=\"bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-6 shadow-card flex flex-col max-h-[700px] overflow-y-auto\">", "{/* Right Col: Inspector */}\n        {viewMode !== \"GENERATOR\" && (<div className=\"bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-6 shadow-card flex flex-col max-h-[700px] overflow-y-auto\">");

// find the closing tag for the Inspector
const inspectorEndRegex = /<\/p>\n              <\/div>\n            <\/>\n          \)}\n        <\/div>\n      <\/div>/;
content = content.replace(inspectorEndRegex, "</p>\n              </div>\n            </>\n          )}\n        </div>\n        )} \n      </div>");

fs.writeFileSync("src/pages/Heatmap.tsx", content);

