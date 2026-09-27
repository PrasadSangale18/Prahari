import { Building2, AlertTriangle, ShieldCheck, Zap, Droplets, Factory, Container, Flame, Package, Truck, Wrench, Beaker } from 'lucide-react';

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

const baseGeometries = [
  { id: 'z1', name: 'Administration', x: 4, y: 4, w: 18, h: 14, icon: Building2 },
  { id: 'z2', name: 'Control Room', x: 26, y: 4, w: 14, h: 14, icon: ShieldCheck },
  { id: 'z3', name: 'Laboratory', x: 44, y: 4, w: 14, h: 14, icon: Beaker },
  { id: 'z4', name: 'Power Plant', x: 62, y: 4, w: 18, h: 14, icon: Zap },
  { id: 'z5', name: 'Workshop', x: 4, y: 22, w: 18, h: 14, icon: Wrench },
  { id: 'z6', name: 'Tank Farm (Crude)', x: 4, y: 40, w: 26, h: 26, icon: Container },
  { id: 'z7', name: 'Tank Farm (Product)', x: 4, y: 70, w: 26, h: 26, icon: Droplets },
  { id: 'z8', name: 'Processing Unit', x: 34, y: 22, w: 28, h: 44, icon: Factory },
  { id: 'z9', name: 'Flare Stack', x: 66, y: 22, w: 30, h: 44, icon: Flame },
  { id: 'z10', name: 'Utilities', x: 34, y: 70, w: 28, h: 14, icon: AlertTriangle },
  { id: 'z11', name: 'Storage', x: 66, y: 70, w: 30, h: 14, icon: Package },
  { id: 'z12', name: 'Loading / Unloading', x: 34, y: 88, w: 38, h: 8, icon: Truck },
];

export const getSiteBlueprint = (siteId: string) => {
  const siteSeed = siteId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const zones = baseGeometries
    .filter((geo, index) => {
      const existsRand = Math.abs(Math.sin(siteSeed + index * 13)) % 1;
      return index < 2 || existsRand > 0.2; 
    })
    .map((geo, index): BlueprintZone => {
      const rand = Math.abs(Math.sin(siteSeed * 2 + index * 7)) % 1;
      const hazardIdx = Math.floor(rand * mockHazards.length);
      
      let risk: 'SIF Potential' | 'Non-SIF' = 'Non-SIF';
      if (rand > 0.7) risk = 'SIF Potential';

      return {
        ...geo,
        risk,
        reports: Math.floor(rand * 40),
        dominantHazard: mockHazards[hazardIdx],
        recentObservation: mockObservations[hazardIdx],
        recommendedAction: mockActions[hazardIdx]
      };
    });

  return { id: `bp-${siteId}`, imageUrl: '/ai-blueprint.jpg', zones };
};

