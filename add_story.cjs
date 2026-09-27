const fs = require('fs');
const file = 'src/data/mockReports.ts';
let content = fs.readFileSync(file, 'utf8');

const bagjanReport = `{
    id: 'rep-000',
    reportId: 'OIL-HSE-2026-0850',
    site: 'Bagjan',
    location: 'Rig-14',
    activity: 'Lifting Operations',
    classification: 'SIF-Potential',
    confidence: 0.98,
    riskLevel: 'Critical',
    lifeSavingRule: 'Safe Mechanical Lifting',
    barrierFailure: 'Uncertified Rigging Equipment',
    rawText: "Subah crane lifting ke time dekha ki jo sling use ho raha tha uspe koi inspection tag ya certification nahi tha. Heavy equipment utha rahe the aur sling ka condition bhi theek nahi lag raha tha. Turant kaam rukwa diya.",
    indicators: ['Uncertified sling', 'No inspection tag', 'Heavy equipment lifting', 'Stop Work Authority initiated'],
    explanation: 'The report indicates a high-risk lifting operation utilizing uncertified and visually degraded rigging gear (slings). A failure during a heavy lift presents an immediate fatality risk to the rigging crew and nearby personnel.',
    recommendedIntervention: 'Permit-to-Work HELD. Quarantine the uncertified slings immediately. Replace with fully certified and color-coded lifting gear. Reassess lifting plan before un-holding the permit.',
    date: '2026-03-09',
    status: 'Open',
    reportedBy: 'A. Sharma (Rigger Lead)'
  },`;

content = content.replace('export const mockReports: SafetyReport[] = [\n', 'export const mockReports: SafetyReport[] = [\n  ' + bagjanReport + '\n');

fs.writeFileSync(file, content, 'utf8');
console.log('Done injecting Bagjan story report');
