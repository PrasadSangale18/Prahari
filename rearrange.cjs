
const fs = require("fs");
const content = fs.readFileSync("src/pages/Analytics.tsx", "utf8");

const parts = content.split("      {/* Analytics Dashboards - Bottom Half */}");
const topHalf = parts[0] + "      {/* Analytics Dashboards - Bottom Half */}\n";
const bottomHalf = parts[1];
const bottomParts = bottomHalf.split("    </motion.div>");
const toReplace = bottomParts[0];
const restOfFile = "\n    </motion.div>" + bottomParts[1];

const card1Split = toReplace.split("{/* IOGP Life-Saving Rule Distribution */}");
const card2Split = card1Split[1].split("{/* Activity Risk Ranking */}");
const card3Split = card2Split[1].split("{/* Recurring Precursor Patterns */}");
const card4Split = card3Split[1].split("{/* Root Cause Exposure Vector (Radar Chart) */}");
const card5Split = card4Split[1].split("{/* SIF Precursor Forecasting */}");
const card6Split = card5Split[1].split("{/* Automated Control Recommendations */}");

const card1 = "{/* IOGP Life-Saving Rule Distribution */}" + card2Split[0].trimEnd();
const card2 = "{/* Activity Risk Ranking */}" + card3Split[0].trimEnd();

let card3Raw = card4Split[0];
card3Raw = card3Raw.replace(/<\/div>\s*<\/div>\s*<div[^>]*>\s*$/, "</div>");
const card3 = "{/* Recurring Precursor Patterns */}" + card3Raw.trimEnd();

const card4 = "{/* Root Cause Exposure Vector (Radar Chart) */}" + card5Split[0].trimEnd();
const card5 = "{/* SIF Precursor Forecasting */}" + card6Split[0].trimEnd();

let card6Raw = card6Split[1];
card6Raw = card6Raw.replace(/<\/div>\s*<\/div>\s*$/, "</div>\n");
const card6 = "{/* Automated Control Recommendations */}" + card6Raw;

const newLayout = `
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start mt-6">
        <div className="flex flex-col gap-6 w-full">
          ${card1}
          ${card4}
        </div>
        <div className="flex flex-col gap-6 w-full">
          ${card2}
          ${card5}
        </div>
        <div className="flex flex-col gap-6 w-full">
          ${card3}
          ${card6}
        </div>
      </div>`;

fs.writeFileSync("src/pages/Analytics.tsx", topHalf + newLayout + restOfFile);
console.log("Done rewriting layout!");

