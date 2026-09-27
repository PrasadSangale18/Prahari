import { SiteSafetyProfile } from '../types/safety';

export const mockSites: SiteSafetyProfile[] = [
  { id: 'site-1', rank: 1, name: 'Duliajan Central Processing Facility', code: 'OIL-DJN-CPF', type: 'Central Gathering & Gas Compression', totalReports: 324, sifReports: 92, sifDensity: 28.4, riskLevel: 'CRITICAL', trend: '+4.2%', topHazard: 'Flammable Hydrocarbon Vapor & H2S Release', activeWells: 48, lastIncidentDaysAgo: 14, lat: 27.36, lng: 95.31 },
  { id: 'site-2', rank: 2, name: 'Digboi Field & Refinery Complex', code: 'OIL-DGB-01', type: 'Refinery & Distillation Units', totalReports: 281, sifReports: 67, sifDensity: 23.8, riskLevel: 'HIGH', trend: '+2.1%', topHazard: 'Hot Work in Class 1 Div 1 Zones', activeWells: 32, lastIncidentDaysAgo: 21, lat: 27.80, lng: 95.70 },
  { id: 'site-3', rank: 3, name: 'Moran High-Pressure Basin', code: 'OIL-MRN-HP', type: 'High-Pressure Gas Injection & Wellheads', totalReports: 412, sifReports: 71, sifDensity: 17.2, riskLevel: 'MEDIUM', trend: '-1.8%', topHazard: 'High-Pressure Manifold Rupture', activeWells: 64, lastIncidentDaysAgo: 38, lat: 27.00, lng: 94.70 },
  { id: 'site-4', rank: 4, name: 'Naharkatiya Production Station', code: 'OIL-NHK-PS4', type: 'Oil Gathering & Water Injection', totalReports: 215, sifReports: 39, sifDensity: 18.1, riskLevel: 'MEDIUM', trend: '+0.5%', topHazard: 'Confined Space Sludge Evacuation', activeWells: 28, lastIncidentDaysAgo: 45, lat: 26.80, lng: 95.10 },
  { id: 'site-5', rank: 5, name: 'Jorhat Crude Delivery Terminal', code: 'OIL-JHT-CDT', type: 'Crude Storage & Pipeline Dispatch', totalReports: 168, sifReports: 22, sifDensity: 13.1, riskLevel: 'LOW', trend: '-3.4%', topHazard: 'Tank Overfill & Static Discharge', activeWells: 12, lastIncidentDaysAgo: 82, lat: 26.75, lng: 94.20 },
  { id: 'site-6', rank: 6, name: 'Bagjan Deep Drilling Rig', code: 'OIL-BGJ-DR4', type: 'Exploratory Deep Drilling Rig', totalReports: 194, sifReports: 49, sifDensity: 25.3, riskLevel: 'CRITICAL', trend: '+5.7%', topHazard: 'Blowout Precursor / Kick Control', activeWells: 4, lastIncidentDaysAgo: 9, lat: 27.65, lng: 94.80 },
  { id: 'site-7', rank: 7, name: 'Kumchai Crude Gathering Station', code: 'OIL-KMC-CGS', type: 'Remote Mountain Gathering Complex', totalReports: 142, sifReports: 24, sifDensity: 16.9, riskLevel: 'MEDIUM', trend: '-0.9%', topHazard: 'Heavy Transport on Hill Slopes', activeWells: 19, lastIncidentDaysAgo: 53, lat: 27.53, lng: 96.10 },
  { id: 'site-8', rank: 8, name: 'Kusijan Early Production System', code: 'OIL-KSJ-EPS', type: 'Temporary Skid Separator & Flare', totalReports: 120, sifReports: 19, sifDensity: 15.8, riskLevel: 'MEDIUM', trend: '+1.2%', topHazard: 'Temporary Piping Vibration & Leakage', activeWells: 8, lastIncidentDaysAgo: 61, lat: 27.10, lng: 95.50 },
  { id: 'site-9', rank: 9, name: 'Shalmari Gas Compressor Terminal', code: 'OIL-SLM-GCT', type: 'Gas Turbines & Booster Compression', totalReports: 110, sifReports: 14, sifDensity: 12.7, riskLevel: 'LOW', trend: '-2.5%', topHazard: 'Rotating Turbine Machinery & Noise', activeWells: 14, lastIncidentDaysAgo: 94, lat: 26.50, lng: 95.80 },
  { id: 'site-10', rank: 10, name: 'Borbil Workover Rig', code: 'OIL-BBL-WR12', type: 'Workover & Tubing Extraction', totalReports: 95, sifReports: 11, sifDensity: 11.5, riskLevel: 'LOW', trend: '-1.1%', topHazard: 'Tubing Elevator Snag & Winch Line', activeWells: 6, lastIncidentDaysAgo: 112, lat: 27.90, lng: 95.20 }
];

export const addMockSite = (name: string, type: string) => {
  const newSite: SiteSafetyProfile = {
    id: `site-${mockSites.length + 1}`,
    rank: mockSites.length + 1,
    name,
    code: `OIL-SITE-${Math.floor(Math.random() * 9000) + 1000}`,
    type,
    totalReports: Math.floor(Math.random() * 200) + 50,
    sifReports: Math.floor(Math.random() * 50) + 10,
    get sifDensity() { return Number(((this.sifReports / this.totalReports) * 100).toFixed(1)); },
    riskLevel: Math.random() > 0.5 ? 'HIGH' : 'MEDIUM',
    trend: `${Math.random() > 0.5 ? '+' : '-'}${(Math.random() * 5).toFixed(1)}%`,
    topHazard: 'Various Operational Hazards',
    activeWells: Math.floor(Math.random() * 20) + 1,
    lastIncidentDaysAgo: Math.floor(Math.random() * 60),
    lat: 27.35 + Number((Math.random() * 0.3).toFixed(4)),
    lng: 95.20 + Number((Math.random() * 0.4).toFixed(4))
  };
  mockSites.push(newSite);
  return newSite;
};