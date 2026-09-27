import { BarrierFailureProfile } from '../types/safety';

export const mockBarrierFailures: BarrierFailureProfile[] = [
  {
    id: 'bf-1',
    rank: 1,
    name: 'LOTO Not Applied',
    occurrences: 127,
    sifCorrelation: 72,
    riskCategory: 'Critical Control',
    affectedSites: ['Duliajan', 'Digboi', 'Bagjan', 'Moran'],
    associatedActivities: ['Maintenance', 'Electrical Work', 'Equipment Isolation', 'Centrifugal Pump Overhaul'],
    trend: [
      { month: 'Jan', count: 18 },
      { month: 'Feb', count: 22 },
      { month: 'Mar', count: 24 },
      { month: 'Apr', count: 19 },
      { month: 'May', count: 23 },
      { month: 'Jun', count: 21 },
    ],
    recommendedIntervention: 'Enforce mandatory two-party physical lockouts with biometric key verification at breaker boxes and high-pressure bleed-off valves.',
    rootCauses: [
      'Time pressure during unplanned pump changeovers',
      'Assumed line was de-energized without zero-energy verification meter check',
      'Missing master lockout hasps in field work vehicles'
    ]
  },
  {
    id: 'bf-2',
    rank: 2,
    name: 'No Fire Watch',
    occurrences: 94,
    sifCorrelation: 61,
    riskCategory: 'Critical Control',
    affectedSites: ['Digboi', 'Duliajan', 'Kusijan', 'Jorhat'],
    associatedActivities: ['Hot Work', 'Pipe Welding', 'Torch Cutting', 'Flare Line Modifications'],
    trend: [
      { month: 'Jan', count: 14 },
      { month: 'Feb', count: 16 },
      { month: 'Mar', count: 17 },
      { month: 'Apr', count: 15 },
      { month: 'May', count: 18 },
      { month: 'Jun', count: 14 },
    ],
    recommendedIntervention: 'Require dedicated fire watch personnel with continuous combustible gas monitors (LEL) within 10 meters; hot work permit immediately suspended if fire watch leaves post.',
    rootCauses: [
      'Fire watch individual assigned dual roles (fabrication helper & watch)',
      'Lack of spark containment blankets on open grating over hydrocarbon drain trenches',
      'Failure to maintain required 30-minute post-weld cool-down watch'
    ]
  },
  {
    id: 'bf-3',
    rank: 3,
    name: 'Expired Permit',
    occurrences: 71,
    sifCorrelation: 57,
    riskCategory: 'Administrative',
    affectedSites: ['Moran', 'Naharkatiya', 'Duliajan', 'Kumchai'],
    associatedActivities: ['Confined Space Entry', 'Night Workover Shift', 'Electrical Breaker Racking', 'Excavation'],
    trend: [
      { month: 'Jan', count: 12 },
      { month: 'Feb', count: 10 },
      { month: 'Mar', count: 15 },
      { month: 'Apr', count: 11 },
      { month: 'May', count: 13 },
      { month: 'Jun', count: 10 },
    ],
    recommendedIntervention: 'Deploy automated digital Permit-to-Work (e-PTW) time expiration geofencing with SCADA permit interlocks on live process units.',
    rootCauses: [
      'Shift-handover gaps between incoming night crew and issuing authority',
      'Work running over designated 8-hour shift without formal permit revalidation',
      'Delayed field signatures while permit coordinator was off-site'
    ]
  },
  {
    id: 'bf-4',
    rank: 4,
    name: 'Gas Test Missing',
    occurrences: 53,
    sifCorrelation: 74,
    riskCategory: 'Critical Control',
    affectedSites: ['Duliajan', 'Naharkatiya', 'Bagjan', 'Digboi'],
    associatedActivities: ['Confined Space Entry', 'Separator Vessel Inspection', 'Mud Pit Cleaning', 'Cellar Excavation'],
    trend: [
      { month: 'Jan', count: 8 },
      { month: 'Feb', count: 9 },
      { month: 'Mar', count: 11 },
      { month: 'Apr', count: 7 },
      { month: 'May', count: 10 },
      { month: 'Jun', count: 8 },
    ],
    recommendedIntervention: 'Implement telemetry-linked multi-gas detectors (O2, LEL, H2S, CO) with mandatory cloud sync prior to opening entry manway bolts.',
    rootCauses: [
      'Assumption that atmospheric air was safe after 2 hours of mechanical ventilation',
      'Uncalibrated 4-gas monitor showing "sensor fault" bypass',
      'Only tested upper manway, ignoring heavier-than-air toxic H2S stratification at bottom sludge'
    ]
  },
  {
    id: 'bf-5',
    rank: 5,
    name: 'PPE Failure',
    occurrences: 38,
    sifCorrelation: 41,
    riskCategory: 'Equipment',
    affectedSites: ['Jorhat', 'Moran', 'Borbil', 'Kumchai'],
    associatedActivities: ['Chemical Handling', 'High Pressure Washing', 'Grinding Work', 'Crude Transfer'],
    trend: [
      { month: 'Jan', count: 7 },
      { month: 'Feb', count: 6 },
      { month: 'Mar', count: 8 },
      { month: 'Apr', count: 5 },
      { month: 'May', count: 6 },
      { month: 'Jun', count: 6 },
    ],
    recommendedIntervention: 'Strict pre-task PPE compatibility audits; mandatory replacement cycles for chemical face shields and fall-arrest harnesses.',
    rootCauses: [
      'Use of standard impact safety glasses instead of chemical splash goggles during caustic chemical dosing',
      'Worn out chin-straps on hard hats during derrick floor operations',
      'Fall arrest lanyard anchored below foot level increasing free-fall distance'
    ]
  },
  {
    id: 'bf-6',
    rank: 6,
    name: 'Bypass Interlock',
    occurrences: 29,
    sifCorrelation: 81,
    riskCategory: 'Critical Control',
    affectedSites: ['Duliajan', 'Bagjan', 'Moran'],
    associatedActivities: ['Separator Maintenance', 'Compressor Override', 'High-Pressure ESD Testing'],
    trend: [
      { month: 'Jan', count: 5 },
      { month: 'Feb', count: 4 },
      { month: 'Mar', count: 6 },
      { month: 'Apr', count: 5 },
      { month: 'May', count: 5 },
      { month: 'Jun', count: 4 },
    ],
    recommendedIntervention: 'Require Level-4 Executive Management approval override keys for any safety instrumented system (SIS) jumper or bypass.',
    rootCauses: [
      'Temporary jumper placed to avoid emergency shutdown during nuisance sensor alarm',
      'Failed to remove override after transmitter replacement'
    ]
  },
  {
    id: 'bf-7',
    rank: 7,
    name: 'Inadequate Ventilation',
    occurrences: 32,
    sifCorrelation: 68,
    riskCategory: 'Critical Control',
    affectedSites: ['Naharkatiya', 'Digboi', 'Kusijan'],
    associatedActivities: ['Tank Sludge Cleaning', 'Enclosed Pit Welding', 'Internal Pipe Coating'],
    trend: [
      { month: 'Jan', count: 5 },
      { month: 'Feb', count: 6 },
      { month: 'Mar', count: 6 },
      { month: 'Apr', count: 5 },
      { month: 'May', count: 5 },
      { month: 'Jun', count: 5 },
    ],
    recommendedIntervention: 'Enforce positive-pressure mechanical blowers (air-horn eductors) continuous operation with airflow indicator flags.',
    rootCauses: [
      'Exhaust blower hose kinked inside manhole reduction',
      'Ventilation equipment powered off during lunch break without re-purging'
    ]
  },
  {
    id: 'bf-8',
    rank: 8,
    name: 'Uncertified Rigging',
    occurrences: 24,
    sifCorrelation: 77,
    riskCategory: 'Equipment',
    affectedSites: ['Bagjan', 'Borbil', 'Duliajan'],
    associatedActivities: ['Heavy Crane Lift', 'Drawworks Replacement', 'Drill Pipe Unloading'],
    trend: [
      { month: 'Jan', count: 4 },
      { month: 'Feb', count: 5 },
      { month: 'Mar', count: 4 },
      { month: 'Apr', count: 3 },
      { month: 'May', count: 5 },
      { month: 'Jun', count: 3 },
    ],
    recommendedIntervention: 'All wire ropes, nylon web slings, and bow shackles must have verified third-party load test certifications and color-coded quarter tags.',
    rootCauses: [
      'Wire rope sling with broken strands picked from uninspected tool box',
      'Lifting asymmetrical 14-ton compressor without documented lift plan or tag lines'
    ]
  },
  {
    id: 'bf-9',
    rank: 9,
    name: 'Defective Grounding',
    occurrences: 19,
    sifCorrelation: 52,
    riskCategory: 'Critical Control',
    affectedSites: ['Jorhat', 'Digboi', 'Moran'],
    associatedActivities: ['Crude Oil Road Tanker Decanting', 'Product Transfer', 'Switchgear Maintenance'],
    trend: [
      { month: 'Jan', count: 3 },
      { month: 'Feb', count: 4 },
      { month: 'Mar', count: 3 },
      { month: 'Apr', count: 2 },
      { month: 'May', count: 4 },
      { month: 'Jun', count: 3 },
    ],
    recommendedIntervention: 'Install automatic interlocked earthing reels with resistance monitor (<10 ohms) that cutoff pump flow if bonding clamp disconnects.',
    rootCauses: [
      'Earth clamp attached over painted truck chassis without bare metal contact',
      'Corroded copper grounding wire severed at tank farm perimeter'
    ]
  },
  {
    id: 'bf-10',
    rank: 10,
    name: 'Missing Guardrail',
    occurrences: 15,
    sifCorrelation: 64,
    riskCategory: 'Procedural',
    affectedSites: ['Digboi', 'Bagjan', 'Naharkatiya'],
    associatedActivities: ['Scaffolding Work', 'Derrick Catwalk Walking', 'Sump Pit Maintenance'],
    trend: [
      { month: 'Jan', count: 2 },
      { month: 'Feb', count: 3 },
      { month: 'Mar', count: 3 },
      { month: 'Apr', count: 2 },
      { month: 'May', count: 3 },
      { month: 'Jun', count: 2 },
    ],
    recommendedIntervention: 'Hard physical barricades and red scaffolding tags whenever toe-boards or mid-rails are temporarily removed for equipment hoist.',
    rootCauses: [
      'Platform grating removed for pipeline tie-in and left unbarricaded overnight',
      'Scaffold handed over without green inspection tag'
    ]
  }
];
