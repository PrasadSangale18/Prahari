import { SafetyReport, IOGPLifeSavingRule } from '../types/safety';

export const mockReports: SafetyReport[] = [
  {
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
    reportedBy: 'A. Sharma (Rigger Lead)',
    priority: 'P1 - Critical'
  },
  {
    id: 'rep-001',
    reportId: 'OIL-HSE-2026-0842',
    site: 'Duliajan',
    location: 'Tank Farm – Unit 4',
    activity: 'Working in Tight Space',
    classification: 'SIF-Potential',
    confidence: 0.94,
    riskLevel: 'Critical',
    lifeSavingRule: 'Confined Space',
    barrierFailure: 'Gas testing not performed',
    rawText: 'Worker entered crude storage tank T-402 confined space without atmospheric gas testing and permit verification. No standby person or extraction tripod was stationed at the top manway.',
    indicators: ['No gas testing', 'Permit verification missing', 'No standby person', 'Working in Tight Space', 'Atmospheric hazard'],
    explanation: 'The report highlights critical failure in multiple primary life-saving controls for confined spaces: entry without pre-entry atmospheric verification (O2, LEL, H2S) and complete absence of an external standby sentry for emergency rescue.',
    recommendedIntervention: 'Immediately halt work; issue Stop Work Authority (SWA). Calibrate multi-gas detector, conduct four-level air sampling, and appoint certified standby sentry before re-issuing entry authorization.',
    date: '2026-03-08',
    status: 'Open',
    priority: 'P1 - Critical',
    reportedBy: 'Field Safety Officer - Unit 4'
  },
  {
    id: 'rep-002',
    reportId: 'OIL-HSE-2026-0841',
    site: 'Digboi',
    location: 'Crude Distillation Column C-101',
    activity: 'Welding Pipes',
    classification: 'SIF-Potential',
    confidence: 0.91,
    riskLevel: 'High',
    lifeSavingRule: 'Hot Work',
    barrierFailure: 'No Fire Watch',
    rawText: 'Contractor welders conducted oxy-acetylene torch cutting and fillet welding on condensate bypass line without dedicated fire watch personnel. Hot molten slag fell onto hydrocarbon-soaked trench gravel below.',
    indicators: ['Hot work in hydrocarbon area', 'Slag on flammable material', 'Missing fire watch', 'No spark habitat'],
    explanation: 'Hot work in flammable operating environment without fire watch directly violates IOGP Hot Work protocol. Slag deposition on hydrocarbon-impregnated substrate presents immediate ignition and vapor explosion precursor.',
    recommendedIntervention: 'Extinguish hot work immediately. Wet down trench gravel with foam/water blanket, deploy certified Fire Watch with charged 50lb dry chemical extinguisher and calibrated continuous LEL sniffer.',
    date: '2026-03-08',
    status: 'Under Investigation',
    priority: 'P2 - High',
    reportedBy: 'HSE Lead Inspector'
  },
  {
    id: 'rep-003',
    reportId: 'OIL-HSE-2026-0840',
    site: 'Moran',
    location: 'High-Pressure Booster Station',
    activity: 'Pump Repair',
    classification: 'SIF-Potential',
    confidence: 0.96,
    riskLevel: 'Critical',
    lifeSavingRule: 'Energy Isolation (LOTO)',
    barrierFailure: 'LOTO Not Applied',
    rawText: 'Technician was unbolting casing flanges on 450 PSI crude booster pump P-12B while suction gate valve was closed by hand but not locked out or tagged. Upstream pressure was still 40 bar.',
    indicators: ['High pressure line', 'No lockout hasp', 'Stored hydraulic energy', 'Unbolting pressurized flange'],
    explanation: 'Working on un-isolated equipment with 40 bar stored kinetic energy and manual valve that could be inadvertently opened by another operator constitutes an extreme high-energy SIF precursor.',
    recommendedIntervention: 'Install mechanical lockout device (LOTO hasp and padlock) on suction and discharge block valves. Bleed off trapped casing pressure via bleed valve and verify zero energy before flange separation.',
    date: '2026-03-07',
    status: 'Open',
    priority: 'P1 - Critical',
    reportedBy: 'Area Mechanical Supervisor'
  },
  {
    id: 'rep-004',
    reportId: 'OIL-HSE-2026-0839',
    site: 'Bagjan',
    location: 'Drilling Rig Floor #4',
    activity: 'Lifting with Crane',
    classification: 'SIF-Potential',
    confidence: 0.93,
    riskLevel: 'Critical',
    lifeSavingRule: 'Safe Mechanical Lifting',
    barrierFailure: 'Uncertified Rigging',
    rawText: 'Roustabout crew hoisted 8.5-ton blowout preventer (BOP) stack module using wire rope slings displaying severe kink deformation and multiple broken strands. Rigging had no valid inspection tag.',
    indicators: ['Damaged wire rope sling', 'Heavy suspended load (8.5 tons)', 'Uncertified rigging', 'Personnel under suspended load'],
    explanation: 'Rigging failure during heavy critical lift above rig floor introduces catastrophic dropped-object hazard with high fatality probability for floor crew.',
    recommendedIntervention: 'Quarantine and destroy damaged wire rope slings immediately. Verify load chart, perform non-destructive testing (NDT) on replacement slings, and enforce lift exclusion zone.',
    date: '2026-03-07',
    status: 'Under Investigation',
    priority: 'P2 - High',
    reportedBy: 'Drilling Superintendent'
  },
  {
    id: 'rep-005',
    reportId: 'OIL-HSE-2026-0838',
    site: 'Naharkatiya',
    location: 'Gas Scrubber Unit 2',
    activity: 'Inspecting Oil Tank',
    classification: 'SIF-Potential',
    confidence: 0.89,
    riskLevel: 'High',
    lifeSavingRule: 'Work Authorization',
    barrierFailure: 'Expired Permit',
    rawText: 'Night maintenance shift continued internal cleaning inside gas scrubber vessel V-201 four hours past the permit expiration time. Neither shift handover endorsement nor gas re-test was logged.',
    indicators: ['Expired work permit', 'No shift handover', 'Lack of gas re-test', 'Night operations'],
    explanation: 'Operations carried out under expired PTW without cross-shift validation lose institutional control and real-time oversight of evolving toxic H2S atmosphere.',
    recommendedIntervention: 'Shut down scrubber operation. Perform full permit revalidation with Area Authority signature and comprehensive multi-gas atmospheric log before granting renewed access.',
    date: '2026-03-06',
    status: 'Mitigated',
    priority: 'P3 - Medium',
    reportedBy: 'Night Shift Shift-in-Charge'
  },
  {
    id: 'rep-006',
    reportId: 'OIL-HSE-2026-0837',
    site: 'Digboi',
    location: 'Sulfur Recovery Unit',
    activity: 'Repairing Chemical Pump',
    classification: 'Non-SIF',
    confidence: 0.88,
    riskLevel: 'Low',
    lifeSavingRule: 'Work Authorization',
    barrierFailure: 'PPE Failure',
    rawText: 'Operator was noticed topping up lube oil on small 0.5 HP dosing pump while wearing standard safety spectacles rather than full wraparound splash goggles. No pressure or chemical spray present.',
    indicators: ['Minor PPE deviation', 'Low-pressure dosing system', 'Lube oil replenishment'],
    explanation: 'Low energy activity involving non-hazardous lubricating oil. While non-compliant with standard eye protection policy, there is no serious injury or fatality precursor present.',
    recommendedIntervention: 'Brief operator on site-wide eye protection PPE standards and issue compliant safety eyewear.',
    date: '2026-03-06',
    status: 'Closed',
    priority: 'P4 - Low',
    reportedBy: 'HSE Patrol Team'
  },
  {
    id: 'rep-007',
    reportId: 'OIL-HSE-2026-0836',
    site: 'Duliajan',
    location: 'Main Gas Trunkline Valve 14',
    activity: 'Releasing Pipe Pressure',
    classification: 'SIF-Potential',
    confidence: 0.95,
    riskLevel: 'Critical',
    lifeSavingRule: 'Line of Fire',
    barrierFailure: 'Bypass Interlock',
    rawText: 'Pipeline technician stood directly in front of needle bleed-off valve discharge port while venting 1,200 PSI dry gas line. Pressure gauge whip check was missing and bleeder port lacked a deflector tee.',
    indicators: ['Extreme pressure (1,200 PSI)', 'Line of fire standing position', 'Missing whip check', 'No discharge deflector'],
    explanation: 'High-pressure pneumatic energy venting directly toward personnel. A projectile failure or sudden gas jet at 1,200 PSI can cause fatal blunt trauma or severe blast amputation.',
    recommendedIntervention: 'Reposition operator at a 90-degree offset angle from vent path. Install stainless steel deflector fitting and whip check cable on all high-pressure bleeding manifolds.',
    date: '2026-03-05',
    status: 'Mitigated',
    priority: 'P3 - Medium',
    reportedBy: 'Pipeline Maintenance Engineer'
  },
  {
    id: 'rep-008',
    reportId: 'OIL-HSE-2026-0835',
    site: 'Jorhat',
    location: 'Dispatch Gantry Bay 3',
    activity: 'Unloading Fuel Truck',
    classification: 'SIF-Potential',
    confidence: 0.92,
    riskLevel: 'High',
    lifeSavingRule: 'Bypass Safety Controls',
    barrierFailure: 'Defective Grounding',
    rawText: 'Crude road tanker was being filled at 1,500 LPM without static bonding clamp attached to truck frame. Earth verification light on loading arm was flashing RED, but loading operator bypassed sensor with magnetic key.',
    indicators: ['Static electricity hazard', 'Bypassed earth interlock', 'High flow hydrocarbon loading', 'Flammable vapor cloud'],
    explanation: 'Bypassing static grounding interlock during high-speed crude loading generates static electrical accumulation that can spark vapor ignition, causing catastrophic tank explosion.',
    recommendedIntervention: 'Lock out loading arm control panel. Revoke operator loading authorization pending disciplinary review, and inspect earthing reel circuit integrity.',
    date: '2026-03-05',
    status: 'Open',
    priority: 'P1 - Critical',
    reportedBy: 'Terminal Safety Inspector'
  },
  {
    id: 'rep-009',
    reportId: 'OIL-HSE-2026-0834',
    site: 'Kumchai',
    location: 'Gathering Manifold Ridge Road',
    activity: 'Driving Heavy Truck',
    classification: 'SIF-Potential',
    confidence: 0.88,
    riskLevel: 'High',
    lifeSavingRule: 'Driving',
    barrierFailure: 'PPE Failure',
    rawText: 'Oilfield vacuum tanker was descending steep 18% mud incline in neutral gear at excessive speed. Driver was not wearing seatbelt and vehicle telemetry recorded 65 km/h in 20 km/h hill zone.',
    indicators: ['Steep incline downhill roll', 'Excessive speed', 'No seatbelt', 'Brake failure risk'],
    explanation: 'Heavy vehicle roll-over on remote hillside road without seatbelt restraint has historically resulted in operator ejection and fatal crush injuries.',
    recommendedIntervention: 'Immobilize vehicle for brake inspection. Mandate low-gear crawl protocols on mountain access roads and enforce in-vehicle monitoring system (IVMS) speed governors.',
    date: '2026-03-04',
    status: 'Under Investigation',
    priority: 'P2 - High',
    reportedBy: 'Logistics Supervisor'
  },
  {
    id: 'rep-0010',
    reportId: 'OIL-HSE-2026-0833',
    site: 'Bagjan',
    location: 'Drill Floor Substructure',
    activity: 'Inspecting High Platform',
    classification: 'SIF-Potential',
    confidence: 0.92,
    riskLevel: 'High',
    lifeSavingRule: 'Working at Height',
    barrierFailure: 'Missing Guardrail',
    rawText: 'Substructure walkway section (height 4.5 meters) had 2 meters of guardrail and kickboard removed to pass hydraulic hoses. Area was left unbarricaded with poor lighting during rain shift.',
    indicators: ['4.5m elevated walkway', 'Missing guardrail', 'Slippery surface / rain', 'No fall arrest tie-off'],
    explanation: 'Unprotected elevated floor edge with slip hazards during wet weather creates an uncontrolled fall-from-height precursor with high potential for traumatic head or spinal injury.',
    recommendedIntervention: 'Install rigid scaffolding barriers and yellow hazard tape immediately. Mandate full-body safety harness with 100% tie-off to certified inertia reel for any personnel within 2 meters.',
    date: '2026-03-04',
    status: 'Mitigated',
    priority: 'P3 - Medium',
    reportedBy: 'Rig HSE Officer'
  },
  {
    id: 'rep-0011',
    reportId: 'OIL-HSE-2026-0832',
    site: 'Kusijan',
    location: 'EPS Skid Flare Knockout',
    activity: 'Changing Gas Burner',
    classification: 'Non-SIF',
    confidence: 0.84,
    riskLevel: 'Medium',
    lifeSavingRule: 'Work Authorization',
    barrierFailure: 'PPE Failure',
    rawText: 'Maintenance worker noticed cold burner nozzle had light carbon buildup and was wiping it with rag. Gloves were lightly oiled. Flare system was positively blinded and cold.',
    indicators: ['Minor equipment maintenance', 'Isolated cold system', 'Oily gloves'],
    explanation: 'Routine surface cleaning on completely isolated, depressurized and de-inventoried equipment. No SIF energy source active.',
    recommendedIntervention: 'Provide fresh nitrile/mechanic gloves and safe degreasing solvent.',
    date: '2026-03-03',
    status: 'Closed',
    priority: 'P4 - Low',
    reportedBy: 'EPS Operator'
  },
  {
    id: 'rep-0012',
    reportId: 'OIL-HSE-2026-0831',
    site: 'Duliajan',
    location: 'High-Voltage Switchgear Room',
    activity: 'High Voltage Electrical Work',
    classification: 'SIF-Potential',
    confidence: 0.97,
    riskLevel: 'Critical',
    lifeSavingRule: 'Energy Isolation (LOTO)',
    barrierFailure: 'LOTO Not Applied',
    rawText: 'Electrical contractor attempted to rack in 11kV vacuum circuit breaker without verifying busbar isolation or wearing arc flash face shield/suit. Interlock defeat key was inserted into door mechanism.',
    indicators: ['11kV high voltage', 'Arc flash boundary breached', 'No arc flash PPE', 'Interlock defeat key used', 'No LOTO lock'],
    explanation: '11kV high-energy electrical switchgear racking without PPE and defeating mechanical interlocks represents an imminent arc flash and electrocution fatality precursor.',
    recommendedIntervention: 'Stop racking immediately. Secure 11kV busbar lockout with safety padlock, verify zero voltage with calibrated high-voltage probe, and mandate Category 4 Arc Flash suit.',
    date: '2026-03-03',
    status: 'Open',
    priority: 'P1 - Critical',
    reportedBy: 'Senior Electrical Engineer'
  }
];

// Dynamically generate the remaining reports up to 105 total to provide rich, comprehensive data across all 10 sites, 9 LSRs, and 10 barrier types
const sitesList = [
  'Duliajan', 'Digboi', 'Moran', 'Naharkatiya',
  'Jorhat', 'Bagjan', 'Kumchai', 'Kusijan',
  'Shalmari', 'Borbil'
];

const locationsBySite: Record<string, string[]> = {
  'Duliajan': ['Tank Farm – Unit 4', 'Central Compressor Bay', 'Crude Dehydration Plant', 'Wellhead Manifold A-12', 'Flare Knockout Drum V-10'],
  'Digboi': ['Crude Distillation Column C-101', 'Lube Oil Blending Shed', 'Boiler House #2', 'Bitumen Loading Rack', 'Effluent Treatment Pit'],
  'Moran': ['High-Pressure Booster Station', 'Gas Lift Compressor Skids', 'Wellpad M-44 High Pressure Tree', 'Separator Battery #3'],
  'Naharkatiya': ['Gas Scrubber Unit 2', 'Water Injection Wellpad #8', 'Sludge Treatment Basin', 'Crude Dispatch Pump Room'],
  'Jorhat': ['Dispatch Gantry Bay 3', 'Crude Storage Tank T-12', 'Pipeline Custody Metering Station', 'Pig Launcher PL-01'],
  'Bagjan': ['Drilling Rig Floor #4', 'Mud Circulation Pits', 'BOP Control House', 'Derrick Mast Platform', 'Generator House'],
  'Kumchai': ['Gathering Manifold Ridge Road', 'Remote Wellhead K-02', 'High-Pressure Choke Manifold', 'Chemical Dosing Skid'],
  'Kusijan': ['EPS Skid Flare Knockout', 'Temporary Test Separator #1', 'Gas Engine Skid #2', 'Condensate Storage Bullet'],
  'Shalmari': ['Gas Turbine Hall #1', 'Gas Cooling Fin Fans', 'Booster Compressor Suction Header', 'Control Room Substation'],
  'Borbil': ['Workover Derrick Floor', 'Mud Tank Agitator Deck', 'Coiled Tubing Unit Platform', 'Wellhead Cellar Pit']
};

const activitiesList = [
  'Working in Tight Space', 'Welding Pipes', 'Pump Repair', 'Lifting with Crane',
  'Inspecting High Platform', 'Releasing Pipe Pressure', 'Sludge pit desludging',
  'Unloading Fuel Truck', 'Changing Gas Burner', 'Mud circulation pit agitation',
  'High Voltage Electrical Work', 'Wireline logging unit hoist', 'Opening Pipeline Hatch',
  'Building Scaffolding', 'Wellhead Christmas tree valve replacement',
  'Repairing Chemical Pump', 'Digging Near Gas Pipe',
  'Driving Heavy Truck', 'Blowout preventer test',
  'Storage tank floating roof seal inspection', 'Nitrogen purging of separator vessel'
];

const lsrRules: IOGPLifeSavingRule[] = [
  'Confined Space', 'Bypass Safety Controls', 'Energy Isolation (LOTO)', 'Hot Work',
  'Line of Fire', 'Safe Mechanical Lifting', 'Driving', 'Working at Height', 'Work Authorization'
];

const barrierTypes = [
  'LOTO Not Applied', 'No Fire Watch', 'Expired Permit', 'Gas Test Missing',
  'PPE Failure', 'Inadequate Ventilation', 'Bypass Interlock', 'Uncertified Rigging',
  'Defective Grounding', 'Missing Guardrail'
];

const sampleNarratives = [
  {
    text: 'Technician opened pig receiver door before verifying that bleed-off valve had equalized pressure to zero. Residual hydrocarbon gas hissed violently when the clamp bolt was loosened.',
    rule: 'Line of Fire' as IOGPLifeSavingRule,
    barrier: 'LOTO Not Applied',
    isSif: true,
    activity: 'Opening Pipeline Hatch',
    indicators: ['Trapped gas pressure', 'High energy release', 'Flange clamp unbolting', 'Missing zero-energy check'],
    explanation: 'Opening pressurized pipeline vessel with trapped energy introduces a lethal projectile and hydrocarbon spray precursor.',
    intervention: 'Install mechanical interlock that prevents receiver clamp opening unless bleed vent is in 100% open position.'
  },
  {
    text: 'Scaffolders working on crude distillation column at 14 meters height erected temporary deck without toe-boards or mid-rails, leaving loose steel wrench on the edge.',
    rule: 'Working at Height' as IOGPLifeSavingRule,
    barrier: 'Missing Guardrail',
    isSif: true,
    activity: 'Building Scaffolding',
    indicators: ['14m working height', 'No toe boards', 'Loose tool at height', 'Dropped object hazard'],
    explanation: 'Work at extreme height lacking dropped object protection presents severe fatality potential to ground workers below.',
    intervention: 'Tie down all tools with lanyards; erect certified toe-boards and enclose lower perimeter with debris netting.'
  },
  {
    text: 'Excavation crew dug within 1 meter of marked 24-inch high-pressure gas trunkline using mechanical backhoe without manual test pit confirmation or valid excavation permit.',
    rule: 'Work Authorization' as IOGPLifeSavingRule,
    barrier: 'Expired Permit',
    isSif: true,
    activity: 'Digging Near Gas Pipe',
    indicators: ['Mechanical digging near live gas line', 'No manual potholing', 'Missing excavation permit'],
    explanation: 'Mechanical impact on live gas transmission main risks immediate rupture, massive fire, and multiple casualties.',
    intervention: 'Stop backhoe immediately. Hand dig exploratory test slots to locate exact depth of pipe prior to any machine work.'
  },
  {
    text: 'Operator entered cellar pit to check mud leakage. Sump had accumulated standing crude oil with perceptible sour rotten-egg odor, but multi-gas monitor was left in vehicle.',
    rule: 'Confined Space' as IOGPLifeSavingRule,
    barrier: 'Gas Test Missing',
    isSif: true,
    activity: 'Working in Tight Space',
    indicators: ['Cellar pit entry', 'Toxic H2S odor', 'No personal gas monitor', 'Oxygen deficiency risk'],
    explanation: 'Pit entry with suspected H2S gas accumulation without continuous personal gas monitor is a direct asphyxiation fatality precursor.',
    intervention: 'Evacuate cellar pit. Test with aspiration pump multi-gas meter from top edge and ventilate with forced air.'
  },
  {
    text: 'Grinding crew threw sparks directly towards open drain pit carrying hydrocarbon wash water. Fire extinguisher at site was expired by 8 months and gauge was in red discharged zone.',
    rule: 'Hot Work' as IOGPLifeSavingRule,
    barrier: 'No Fire Watch',
    isSif: true,
    activity: 'Welding Pipes',
    indicators: ['Grinding sparks near hydrocarbon drain', 'Discharged fire extinguisher', 'No fire blanket'],
    explanation: 'Hot spark projection towards vapor-emitting drain without operational firefighting equipment presents flash fire risk.',
    intervention: 'Cover drain with neoprene seal blanket and replace extinguisher with tested unit.'
  },
  {
    text: 'Forklift operator transported heavy pump motor without securing safety chains. Motor tipped off tines into scrap yard during turn at 5 km/h. No personnel in immediate vicinity.',
    rule: 'Safe Mechanical Lifting' as IOGPLifeSavingRule,
    barrier: 'Uncertified Rigging',
    isSif: false,
    activity: 'Lifting with Crane',
    indicators: ['Unsecured equipment on forks', 'Low speed rollover', 'Clear exclusion zone'],
    explanation: 'Equipment dropped at ground level in clear yard area with no workers exposed. Near-miss without fatal energy vector.',
    intervention: 'Require strapping of all motors and palletized equipment prior to forklift transport.'
  },
  {
    text: 'Contractor painter was observed scraping rust from ground-level pipe support without wearing safety glasses. Fleck of paint fell onto cheek, no injury reported.',
    rule: 'Work Authorization' as IOGPLifeSavingRule,
    barrier: 'PPE Failure',
    isSif: false,
    activity: 'Repairing Chemical Pump',
    indicators: ['Minor scraping task', 'Ground level', 'PPE non-compliance'],
    explanation: 'Minor procedural PPE non-conformance with minimal kinetic energy and zero SIF likelihood.',
    intervention: 'Provide safety glasses and remind contractor of PPE policy.'
  },
  {
    text: 'Compressor bypass valve jumper was installed across emergency shutdown (ESD) vibration sensor because sensor was alarming intermittently during heavy thunderstorm.',
    rule: 'Bypass Safety Controls' as IOGPLifeSavingRule,
    barrier: 'Bypass Interlock',
    isSif: true,
    activity: 'Pump Repair',
    indicators: ['Defeated ESD vibration sensor', 'High-speed rotating machinery', 'Unauthorized jumper'],
    explanation: 'Bypassing vibration shutdown on high-pressure gas compressor can lead to catastrophic impeller disintegration and casing rupture.',
    intervention: 'Remove jumper immediately. Troubleshoot vibration sensor under authorized management of change (MOC).'
  },
  {
    text: 'Drill crew hoisted 30-foot drill collar without using safety clamp on rotary table slip. Pipe slipped 2 inches before catching on lower shoulder.',
    rule: 'Line of Fire' as IOGPLifeSavingRule,
    barrier: 'LOTO Not Applied',
    isSif: true,
    activity: 'Inspecting High Platform',
    indicators: ['Unsecured heavy tubular', 'Rotary table slip slip', 'Crush hazard'],
    explanation: 'Tubular slipping through rotary table creates sudden uncontrolled downward descent capable of shearing limbs or causing fatalities.',
    intervention: 'Mandate safety clamp installation for all slick drill collars before releasing hoisting elevator.'
  },
  {
    text: 'Field driver backed utility pickup truck into stationary signpost at gathering station parking lot. Speed was 4 km/h; vehicle bumper dented.',
    rule: 'Driving' as IOGPLifeSavingRule,
    barrier: 'PPE Failure',
    isSif: false,
    activity: 'Driving Heavy Truck',
    indicators: ['Low speed parking impact', 'Property damage only', 'No injuries'],
    explanation: 'Low speed parking incident with zero life safety threat.',
    intervention: 'Install reversing sensor or enforce spotter policy in parking bays.'
  }
];

// Generate 93 additional realistic reports
for (let i = 13; i <= 105; i++) {
  const pad = i < 100 ? (i < 10 ? `00${i}` : `0${i}`) : `${i}`;
  const siteIndex = i % sitesList.length;
  const siteName = sitesList[siteIndex];
  const siteLocations = locationsBySite[siteName] || ['Central Unit', 'Process Area'];
  const location = siteLocations[i % siteLocations.length];
  const template = sampleNarratives[i % sampleNarratives.length];
  
  const isSif = i % 3 !== 0; // ~66% SIF / High Risk for demonstration
  const conf = +(0.85 + (i % 14) * 0.01).toFixed(2);
  const day = (i % 28) + 1;
  const month = i % 2 === 0 ? '02' : '03';
  const date = `2026-${month}-${day < 10 ? '0' + day : day}`;
  
  const riskLevel = isSif 
    ? (conf > 0.92 ? 'Critical' : 'High')
    : (conf > 0.88 ? 'Medium' : 'Low');

  mockReports.push({
    id: `rep-${pad}`,
    reportId: `OIL-HSE-2026-08${pad}`,
    site: siteName,
    location: location,
    activity: template.activity,
    classification: isSif ? 'SIF-Potential' : 'Non-SIF',
    confidence: isSif ? conf : +(conf - 0.06).toFixed(2),
    riskLevel: riskLevel,
    lifeSavingRule: template.rule,
    barrierFailure: template.barrier,
    rawText: `[Report #${i}] At ${siteName} (${location}) during ${template.activity}: ${template.text}`,
    indicators: template.indicators,
    explanation: template.explanation,
    recommendedIntervention: template.intervention,
    date: date,
    status: i % 4 === 0 ? 'Closed' : (i % 3 === 0 ? 'Under Investigation' : (i % 2 === 0 ? 'Mitigated' : 'Open')),
    priority: 'P1 - Critical',
    reportedBy: `Inspector #${(i % 15) + 1} - ${siteName.split(' - ')[0]}`
  });
}

