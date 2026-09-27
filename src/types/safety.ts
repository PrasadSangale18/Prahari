export type SIFClassification = 'SIF-Potential' | 'Non-SIF';

export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type IOGPLifeSavingRule = 
  | 'Confined Space'
  | 'Bypass Safety Controls'
  | 'Energy Isolation (LOTO)'
  | 'Hot Work'
  | 'Line of Fire'
  | 'Safe Mechanical Lifting'
  | 'Driving'
  | 'Working at Height'
  | 'Work Authorization'
  | 'No SIF Life-Saving Rule Triggered';

export type BarrierFailureType =
  | 'LOTO Not Applied'
  | 'No Fire Watch'
  | 'Expired Permit'
  | 'Gas Test Missing'
  | 'PPE Failure'
  | 'Inadequate Ventilation'
  | 'Bypass Interlock'
  | 'Uncertified Rigging'
  | 'Defective Grounding'
  | 'Missing Guardrail';

export interface SafetyReport {
  id: string;
  reportId: string;
  site: string;
  location: string;
  activity: string;
  classification: SIFClassification;
  confidence: number;
  riskLevel: RiskLevel;
  lifeSavingRule: IOGPLifeSavingRule;
  barrierFailure: string;
  rawText: string;
  indicators: string[];
  explanation: string;
  recommendedIntervention: string;
  date: string;
  status: 'Open' | 'Under Investigation' | 'Mitigated' | 'Closed';
  actionTaken?: string;
  reportedBy?: string;
  priority: 'P1 - Critical' | 'P2 - High' | 'P3 - Medium' | 'P4 - Low';
}

export interface SiteSafetyProfile {
  id: string;
  rank: number;
  name: string;
  code: string;
  type: string;
  totalReports: number;
  sifReports: number;
  sifDensity: number; // e.g. 28.4%
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  trend: string;
  topHazard: string;
  activeWells?: number;
  lastIncidentDaysAgo: number;
  lat?: number;
  lng?: number;
}

export interface BarrierFailureProfile {
  id: string;
  rank: number;
  name: string;
  occurrences: number;
  sifCorrelation: number; // e.g. 72%
  riskCategory: 'Critical Control' | 'Administrative' | 'Procedural' | 'Equipment';
  affectedSites: string[];
  associatedActivities: string[];
  trend: { month: string; count: number }[];
  recommendedIntervention: string;
  rootCauses: string[];
}

export interface AIAnalysisResult {
  classification: SIFClassification;
  confidence: number;
  severity: RiskLevel;
  lifeSavingRule: IOGPLifeSavingRule;
  activity: string;
  location: string;
  barrierFailure: string;
  indicators: string[];
  explanation: string;
  recommendedIntervention: string;
  decisionLog?: string[];
}

export interface DashboardStats {
  sifPotential: number;
  sifTrend: string;
  highRisk: number;
  highRiskTrend: string;
  nonSif: number;
  nonSifTrend: string;
  totalReports: number;
  totalTrend: string;
}

export interface BulkUploadRecord {
  reportId: string;
  rawText: string;
  site: string;
  activity: string;
  prediction: SIFClassification;
  confidence: number;
  lifeSavingRule: IOGPLifeSavingRule;
  barrierFailure: string;
  riskLevel: RiskLevel;
}

