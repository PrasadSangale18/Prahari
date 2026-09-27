
const fs = require("fs");
let content = fs.readFileSync("src/data/mockSites.ts", "utf8");

content = content.replace(/riskLevel: .HIGH., trend: .\+4\.2%., topHazard: .Flammable Hydrocarbon Vapor & H2S Release./, "riskLevel: 'CRITICAL', trend: '+4.2%', topHazard: 'Flammable Hydrocarbon Vapor & H2S Release'");
content = content.replace(/riskLevel: .HIGH., trend: .\+5\.7%., topHazard: .Blowout Precursor \/ Kick Control./, "riskLevel: 'CRITICAL', trend: '+5.7%', topHazard: 'Blowout Precursor / Kick Control'");

fs.writeFileSync("src/data/mockSites.ts", content);

