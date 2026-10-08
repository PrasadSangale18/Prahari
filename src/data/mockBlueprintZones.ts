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
  { id: 'z1', name: 'Administration', x: 4, y: 4, w: 21.5, h: 20.75, icon: Building2 },
  { id: 'z2', name: 'Control Room', x: 27.5, y: 4, w: 21.5, h: 20.75, icon: ShieldCheck },
  { id: 'z3', name: 'Laboratory', x: 51, y: 4, w: 21.5, h: 20.75, icon: Beaker },
  { id: 'z4', name: 'Power Plant', x: 74.5, y: 4, w: 21.5, h: 20.75, icon: Zap },
  { id: 'z5', name: 'Workshop', x: 4, y: 27.75, w: 21.5, h: 20.75, icon: Wrench },
  { id: 'z8', name: 'Processing Unit', x: 27.5, y: 27.75, w: 45, h: 44.5, icon: Factory },
  { id: 'z9', name: 'Flare Stack', x: 74.5, y: 27.75, w: 21.5, h: 44.5, icon: Flame },
  { id: 'z6', name: 'Tank Farm (Crude)', x: 4, y: 51.5, w: 21.5, h: 20.75, icon: Container },
  { id: 'z7', name: 'Tank Farm (Product)', x: 4, y: 75.25, w: 21.5, h: 20.75, icon: Droplets },
  { id: 'z10', name: 'Utilities', x: 27.5, y: 75.25, w: 21.5, h: 20.75, icon: AlertTriangle },
  { id: 'z12', name: 'Loading / Unloading', x: 51, y: 75.25, w: 21.5, h: 20.75, icon: Truck },
  { id: 'z11', name: 'Storage', x: 74.5, y: 75.25, w: 21.5, h: 20.75, icon: Package },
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

