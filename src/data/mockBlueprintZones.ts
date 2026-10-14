import { Building2, AlertTriangle, ShieldCheck, Zap, Droplets, Factory, Flame, Package, Truck, Wrench, Beaker } from 'lucide-react';

export interface BlueprintZone {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  icon: any;
  risk: 'SIF Potential' | 'Non-SIF';
  reports: number;
  dominantHazard: string;
  recentObservation: string;
  recommendedAction: string;
}

const mockHazards = [
  'H2S Leak Detected', 'High Pressure Anomaly', 'Temperature Exceedance', 'Unauthorized Personnel', 'Equipment Vibration', 'Spill Risk', 'LOTO Violation'
];

const mockObservations = [
  'Sensor HC-882 reporting minor fluctuations.', 'Visual inspection noted corrosion on main valve.',
  'Routine maintenance overdue by 3 days.', 'Contractor badge scanned in restricted zone.',
  'Pump #4 showing abnormal vibration patterns.'
];

const mockActions = [
  'Dispatch response team for immediate inspection.', 'Calibrate sensor and monitor for 24 hours.',
  'Initiate automated shutdown sequence if threshold crossed.', 'Send automated warning to personnel device.', 'Schedule emergency maintenance.'
];

// Official 11 Operational Zones for Duliajan Central Processing Facility (CPF)
export const DULIAJAN_CPF_ZONES: BlueprintZone[] = [
  { 
    id: 'z1', 
    name: 'Administration', 
    x: 4, 
    y: 4, 
    w: 21.5, 
    h: 20.75, 
    icon: Building2, 
    risk: 'Non-SIF', 
    reports: 5, 
    dominantHazard: 'H2S Leak Detected', 
    recentObservation: 'Sensor HC-882 reporting minor fluctuations.', 
    recommendedAction: 'Dispatch response team for immediate inspection.' 
  },
  { 
    id: 'z2', 
    name: 'Control Room', 
    x: 27.5, 
    y: 4, 
    w: 21.5, 
    h: 20.75, 
    icon: ShieldCheck, 
    risk: 'SIF Potential', 
    reports: 18, 
    dominantHazard: 'Emergency ESD Bypass Active', 
    recentObservation: 'Compressor train safety interlock override left unlogged during handover.', 
    recommendedAction: 'Re-validate Trip Bypass Authorization (TBA) and restore SIL-rated trip.' 
  },
  { 
    id: 'z3', 
    name: 'Laboratory', 
    x: 51, 
    y: 4, 
    w: 21.5, 
    h: 20.75, 
    icon: Beaker, 
    risk: 'SIF Potential', 
    reports: 12, 
    dominantHazard: 'Flammable Vapor Exposure', 
    recentObservation: 'Crude assay distillation fume extractor velocity dropped below 0.5 m/s.', 
    recommendedAction: 'Inspect rooftop extraction fan belt and recalibrate LEL sensors.' 
  },
  { 
    id: 'z4', 
    name: 'Power Plant', 
    x: 74.5, 
    y: 4, 
    w: 21.5, 
    h: 20.75, 
    icon: Zap, 
    risk: 'SIF Potential', 
    reports: 22, 
    dominantHazard: 'High Voltage Arc Flash Risk', 
    recentObservation: 'Substation 33kV switchgear breaker racked in with door interlock unlatched.', 
    recommendedAction: 'Halt switching sequence; verify arc flash boundaries and flash PPE category 4.' 
  },
  { 
    id: 'z5', 
    name: 'Workshop', 
    x: 4, 
    y: 27.75, 
    w: 21.5, 
    h: 20.75, 
    icon: Wrench, 
    risk: 'Non-SIF', 
    reports: 8, 
    dominantHazard: 'Unguarded Rotating Machinery', 
    recentObservation: 'Lathe chuck shield micro-switch loose during tool grinding.', 
    recommendedAction: 'Quarantine machinery until interlock micro-switch is replaced.' 
  },
  { 
    id: 'z8', 
    name: 'Processing Unit', 
    x: 27.5, 
    y: 27.75, 
    w: 45, 
    h: 44.5, 
    icon: Factory, 
    risk: 'Non-SIF', 
    reports: 34, 
    dominantHazard: 'Separator High-Pressure Trip', 
    recentObservation: 'HP Separator V-101 relief bypass valve handwheel locked without car-seal.', 
    recommendedAction: 'Apply verified green car-seal and register in critical isolation log.' 
  },
  { 
    id: 'z9', 
    name: 'Flare Stack', 
    x: 74.5, 
    y: 27.75, 
    w: 21.5, 
    h: 44.5, 
    icon: Flame, 
    risk: 'SIF Potential', 
    reports: 16, 
    dominantHazard: 'Ignition System Malfunction', 
    recentObservation: 'Continuous flame scanner optical sensor failure during wet gas flaring.', 
    recommendedAction: 'Fire auxiliary pellet igniter and schedule stack tip camera inspection.' 
  },
  { 
    id: 'z7', 
    name: 'Tank Farm (Product)', 
    x: 4, 
    y: 75.25, 
    w: 21.5, 
    h: 20.75, 
    icon: Droplets, 
    risk: 'SIF Potential', 
    reports: 27, 
    dominantHazard: 'Confined Space & Toxic Sludge', 
    recentObservation: 'Tank T-402 bottom manway unbolted without certified multi-gas verification.', 
    recommendedAction: 'Enforce SWA immediately; perform 4-point atmospheric check and post certified entry sentry.' 
  },
  { 
    id: 'z10', 
    name: 'Utilities', 
    x: 27.5, 
    y: 75.25, 
    w: 21.5, 
    h: 20.75, 
    icon: AlertTriangle, 
    risk: 'Non-SIF', 
    reports: 9, 
    dominantHazard: 'High-Pressure Steam Flange Weep', 
    recentObservation: 'Boiler feed steam line flange insulation cladding wet from gland weep.', 
    recommendedAction: 'Retorque live gland bolts under hot-bolting permit protocol.' 
  },
  { 
    id: 'z12', 
    name: 'Loading / Unloading', 
    x: 51, 
    y: 75.25, 
    w: 21.5, 
    h: 20.75, 
    icon: Truck, 
    risk: 'Non-SIF', 
    reports: 14, 
    dominantHazard: 'Static Grounding Reel Disconnect', 
    recentObservation: 'Bay 2 road tanker grounding interlock clamp copper jaw oxidized.', 
    recommendedAction: 'Polish grounding clamp contacts and verify loop resistance < 10 ohms.' 
  },
  { 
    id: 'z11', 
    name: 'Storage', 
    x: 74.5, 
    y: 75.25, 
    w: 21.5, 
    h: 20.75, 
    icon: Package, 
    risk: 'SIF Potential', 
    reports: 19, 
    dominantHazard: 'Overhead Crane Suspended Load', 
    recentObservation: 'Scaffold pipe bundles hoisted directly over personnel designated walking corridor.', 
    recommendedAction: 'Erect rigid barricades and establish spotter-enforced exclusion zone.' 
  },
];

export const getZonesForSite = (siteNameOrId: string): string[] => {
  const normalized = (siteNameOrId || '').toLowerCase();
  if (normalized.includes('duliajan') || normalized === 'site-1') {
    return DULIAJAN_CPF_ZONES.map(z => z.name);
  }
  if (normalized.includes('bagjan') || normalized === 'site-6') {
    return [
      'Rig Floor',
      'Mud Pit & Pumping Area',
      'Monkey Board & Derrick',
      'BOP Manifold',
      'Pipe Rack & Catwalk',
      'Generator Station',
      'Substructure & Cellar',
      'Living Quarters'
    ];
  }
  if (normalized.includes('digboi') || normalized === 'site-2') {
    return [
      'Crude Distillation Unit',
      'Catalytic Cracking Unit',
      'Lube Oil Plant',
      'Tank Farm Sector B',
      'Boiler House',
      'Central Workshop',
      'Dispatch Gantry',
      'Fire Station & Control'
    ];
  }
  return [
    'Administration',
    'Control Room',
    'Wellhead Manifold',
    'Gas Compressor Station',
    'Separation Unit',
    'Pipeline Corridor',
    'Loading / Unloading',
    'Storage & Utilities'
  ];
};

export const getSiteBlueprint = (siteId: string) => {
  if (siteId === 'site-1' || siteId.toLowerCase().includes('duliajan')) {
    return { id: `bp-${siteId}`, imageUrl: '/ai-blueprint.jpg', zones: DULIAJAN_CPF_ZONES };
  }

  const siteSeed = siteId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const zones = DULIAJAN_CPF_ZONES
    .filter((_, index) => {
      const existsRand = Math.abs(Math.sin(siteSeed + index * 13)) % 1;
      return index < 3 || existsRand > 0.25; 
    })
    .map((geo, index): BlueprintZone => {
      const rand = Math.abs(Math.sin(siteSeed * 2 + index * 7)) % 1;
      const hazardIdx = Math.floor(rand * mockHazards.length);
      
      let risk: 'SIF Potential' | 'Non-SIF' = 'Non-SIF';
      if (rand > 0.65) risk = 'SIF Potential';

      return {
        ...geo,
        risk,
        reports: Math.floor(rand * 35) + 3,
        dominantHazard: mockHazards[hazardIdx],
        recentObservation: mockObservations[hazardIdx],
        recommendedAction: mockActions[hazardIdx]
      };
    });

  return { id: `bp-${siteId}`, imageUrl: '/ai-blueprint.jpg', zones };
};
