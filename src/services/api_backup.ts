import {
  SafetyReport,
  SiteSafetyProfile,
  BarrierFailureProfile,
  AIAnalysisResult,
  DashboardStats,
  BulkUploadRecord,
  IOGPLifeSavingRule
} from '../types/safety';
import { mockReports } from '../data/mockReports';
import { mockSites } from '../data/mockSites';
import { mockBarrierFailures } from '../data/mockBarrierFailures';

// Simulated network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  /**
   * Analyze a single safety report narrative using the SIF Safety-NLP engine
   */
  async analyzeReport(rawText: string): Promise<AIAnalysisResult> {
    await delay(2800); // Extended latency to showcase the loading animation

    if (rawText.trim().length < 20) {
      throw new Error("Input text is too short or lacks sufficient semantic context for reliable SIF NLP inference.");
    }
    
    // Simple gibberish detector (e.g., "got bast fir", random characters, lack of spaces)
    if (!rawText.includes(' ') && rawText.length > 10) {
      throw new Error("Input appears to be malformed or non-linguistic data. Unable to parse tokens.");
    }
    
    // Check if the input contains at least some common safety/work keywords to make it look like it's actually analyzing.
    // Otherwise, we throw an error asking for more context.
    const hasContext = /(work|permit|safe|hazard|check|test|found|saw|observed|did|was|were|operator|crew|pump|valve|pipe|tank|line|site|area|job|task|fire|flame|gas|h2s|toxic|spill|leak|drop|fall)/i.test(rawText);
    if (!hasContext && rawText.trim().split(/\s+/).length < 5) {
        throw new Error("Safety-NLP requires more contextual information. Please describe the activity, hazard, or condition clearly.");
    }

    const lower = rawText.toLowerCase();

    let rule: IOGPLifeSavingRule = 'Work Authorization';
    let activity = 'General Field Maintenance';
    let location = 'Central Processing Facility – Bay 2';
    let barrier = 'PPE Failure';
    let isSif = false;
    let confidence = 0.88;
    const indicators: string[] = [];

    // Context-sensitive NLP heuristics for mock inference
    // First, check for explicitly safe/routine acts to prevent false positives from keyword collisions (like "pressure gauge")
    if (lower.includes('routine') || lower.includes('green zone') || lower.includes('safe') || lower.includes('secured')) {
      rule = 'Work Authorization';
      activity = 'Routine Safety Inspection';
      location = 'General Sector 4 Area';
      barrier = 'None (Safe Act)';
      isSif = false;
      confidence = 0.98;
      indicators.push('Routine compliance verification');
      indicators.push('No hazardous energy deviations');
      indicators.push('Equipment operating within safe design limits');
    } else if (lower.includes('confined') || lower.includes('tank') || lower.includes('vessel') || lower.includes('manhole') || lower.includes('cellar') || lower.includes('h2s') || lower.includes('toxic') || lower.includes('gas') || lower.includes('fume')) {
      rule = 'Confined Space';
      activity = 'Confined-space entry';
      location = lower.includes('tank') ? 'Tank Farm – Unit 4' : 'Vessel Sludge Sump';
      barrier = lower.includes('gas') ? 'Gas testing not performed' : 'Inadequate Ventilation';
      isSif = true;
      confidence = 0.94;
      indicators.push('Confined-space entry hazard');
      if (lower.includes('gas') || lower.includes('air') || lower.includes('test')) {
        indicators.push('No atmospheric gas testing');
      }
      if (lower.includes('standby') || lower.includes('sentry') || lower.includes('alone')) {
        indicators.push('Missing designated standby person');
      }
      indicators.push('Oxygen deficiency / toxic gas accumulation risk');
    } else if (lower.includes('loto') || lower.includes('lock') || lower.includes('isolate') || lower.includes('electrical') || lower.includes('voltage') || lower.includes('breaker') || lower.includes('pressure')) {
      rule = 'Energy Isolation (LOTO)';
      activity = lower.includes('breaker') || lower.includes('voltage') ? 'Transformer substation racking' : 'Centrifugal pump overhaul';
      location = 'High-Voltage Switchgear Room';
      barrier = 'LOTO Not Applied';
      isSif = true;
      confidence = 0.96;
      indicators.push('High-energy mechanical or electrical source');
      indicators.push('Lockout / Tagout hasp not secured');
      indicators.push('Absence of verified zero-energy state');
      indicators.push('Hazardous kinetic/pressure release precursor');
    } else if (lower.includes('weld') || lower.includes('hot work') || lower.includes('torch') || lower.includes('grind') || lower.includes('spark') || lower.includes('flame') || lower.includes('fire') || lower.includes('burn') || lower.includes('smoke')) {
      rule = 'Hot Work';
      activity = 'Pipe welding';
      location = 'Crude Distillation Column C-101';
      barrier = 'No Fire Watch';
      isSif = true;
      confidence = 0.92;
      indicators.push('Open spark generation in hydrocarbon zone');
      indicators.push('Lack of continuous dedicated Fire Watch');
      indicators.push('Combustible vapor ignition threat');
    } else if (lower.includes('lift') || lower.includes('crane') || lower.includes('sling') || lower.includes('rigging') || lower.includes('hoist') || lower.includes('suspended')) {
      rule = 'Safe Mechanical Lifting';
      activity = 'Heavy crane lift';
      location = 'Drilling Rig Floor #4';
      barrier = 'Uncertified Rigging';
      isSif = true;
      confidence = 0.93;
      indicators.push('Heavy suspended load');
      indicators.push('Personnel positioning in drop zone');
      indicators.push('Damaged or uninspected lifting tackle');
    } else if (lower.includes('height') || lower.includes('scaffold') || lower.includes('ladder') || lower.includes('fall') || lower.includes('guardrail')) {
      rule = 'Working at Height';
      activity = 'Scaffolding erection on column';
      location = 'Derrick Mast Platform Level 3';
      barrier = 'Missing Guardrail';
      isSif = true;
      confidence = 0.91;
      indicators.push('Elevated working surface without perimeter protection');
      indicators.push('Fall arrest lanyard not anchored');
      indicators.push('Dropped object hazard to ground crew');
    } else if (lower.includes('bypass') || lower.includes('jumper') || lower.includes('interlock') || lower.includes('override') || lower.includes('defeat')) {
      rule = 'Bypass Safety Controls';
      activity = 'Separator maintenance';
      location = 'Process Safety Instrument Rack';
      barrier = 'Bypass Interlock';
      isSif = true;
      confidence = 0.95;
      indicators.push('Safety critical device override (SIS)');
      indicators.push('Interlock jumpered without MOC authorization');
      indicators.push('Emergency shutdown barrier compromised');
    } else if (lower.includes('drive') || lower.includes('truck') || lower.includes('vehicle') || lower.includes('speed') || lower.includes('road')) {
      rule = 'Driving';
      activity = 'Heavy vehicle transport on lease road';
      location = 'Field Incline Access Road';
      barrier = 'PPE Failure';
      isSif = lower.includes('speed') || lower.includes('incline') || lower.includes('seatbelt');
      confidence = 0.89;
      indicators.push('Mobile heavy equipment movement');
      if (lower.includes('seatbelt')) indicators.push('Seatbelt restraint not fastened');
      if (lower.includes('speed')) indicators.push('Excessive speed on unpaved terrain');
    } else {
      rule = 'Work Authorization';
      activity = rawText.split(' ').slice(0, 4).join(' ') + '...';
      location = lower.includes('delhi') ? 'Delhi Regional Hub' : 'Field Maintenance Bay';
      barrier = 'Expired Permit';
      isSif = false;
      confidence = 0.82;
      indicators.push('Procedural permit discrepancy');
      indicators.push('Low immediate kinetic hazard');
    }

    const isSafeAct = barrier === 'None (Safe Act)';

    const explanation = isSif
      ? `The report contains multiple indicators associated with serious injury/fatality potential, including high-energy hazards, missing critical control barriers (${barrier}), and violation of IOGP standard for ${rule}.`
      : isSafeAct 
        ? `The observation describes a fully compliant, routine operation with all required safety controls in place and actively functioning. No SIF precursors detected.`
        : `The observation describes a low-energy or administrative non-conformance without direct SIF precursors. Primary risk is controlled by secondary barriers.`;

    const recommendedIntervention = isSif
      ? `Immediately invoke Stop Work Authority (SWA). Verify physical control integrity, perform zero-energy atmospheric validation, and enforce strict compliance with ${rule} before resumption.`
      : isSafeAct
        ? `Acknowledge positive safety behavior. Log the proactive inspection for safety culture metrics and trend analysis.`
        : `Record observation in behavioral safety log. Conduct toolbox talk with work party regarding adherence to standard operating procedures.`;

    const decisionLog: string[] = [
      '[SYS] Ingesting unstructured safety report...',
      '[NLP] Tokenizing text and extracting entity relationships...'
    ];

    if (isSif) {
      decisionLog.push(`[AI] Detected fatal-potential hazard indicator associated with ${rule}.`);
      decisionLog.push(`[AI] Identified barrier failure: ${barrier}.`);
      decisionLog.push(`[AI] Context analysis indicates ${confidence * 100}% confidence for SIF potential.`);
    } else {
      decisionLog.push(`[AI] No immediate fatal-potential precursor identified.`);
      decisionLog.push(`[AI] Categorized as administrative or low-energy non-conformance.`);
    }

    return {
      classification: isSif ? 'SIF-Potential' : 'Non-SIF',
      confidence,
      lifeSavingRule: rule,
      severity: isSif ? 'Critical' : 'Low',
      activity,
      location,
      barrierFailure: barrier,
      indicators,
      explanation,
      recommendedIntervention,
      decisionLog
    };
  },

  /**
   * Save an analyzed narrative to the mock report database
   */
  async saveAnalysisAsReport(rawText: string, analysis: AIAnalysisResult): Promise<SafetyReport> {
    await delay(300);
    const idNum = Math.floor(Math.random() * 1000).toString().padStart(4, '0');
    const newReport: SafetyReport = {
      id: `OIL-HSE-${new Date().getFullYear()}-${idNum}`,
      reportId: `OIL-HSE-${new Date().getFullYear()}-${idNum}`,
      date: new Date().toISOString().split('T')[0],
      site: analysis.location.includes('Tank') ? 'Duliajan' : 'Moran', // mock mapping
      location: analysis.location,
      activity: analysis.activity,
      classification: analysis.classification as any,
      confidence: analysis.confidence,
      lifeSavingRule: analysis.lifeSavingRule,
      barrierFailure: analysis.barrierFailure,
      riskLevel: analysis.severity as any,
      rawText,
      indicators: analysis.indicators,
      explanation: analysis.explanation,
      recommendedIntervention: analysis.recommendedIntervention,
      status: 'Open',
      priority: 'P1 - Critical'
    };
    
    mockReports.unshift(newReport);
    return newReport;
  },

  /**
   * Bulk dataset batch processing simulation
   */
  async uploadDataset(
    _file: File, 
    onProgress?: (progress: number, count: number) => void
  ): Promise<{
    records: BulkUploadRecord[];
    total: number;
    sifCount: number;
    highRiskCount: number;
    nonSifCount: number;
  }> {
    const totalRecords = 1248;
    const steps = 10;

    for (let i = 1; i <= steps; i++) {
      await delay(200);
      const currentProgress = Math.min(100, Math.round((i / steps) * 100));
      const processedCount = Math.round((currentProgress / 100) * totalRecords);
      if (onProgress) {
        onProgress(currentProgress, processedCount);
      }
    }

    // Sample preview records matching prompt
    const previewRecords: BulkUploadRecord[] = [
      {
        reportId: 'OIL-BLK-1001',
        rawText: 'Contractor entered crude storage tank T-402 without prior gas testing or permit verification.',
        site: 'Duliajan',
        activity: 'Confined-space entry',
        prediction: 'SIF-Potential',
        confidence: 0.94,
        lifeSavingRule: 'Confined Space',
        barrierFailure: 'Gas testing not performed',
        riskLevel: 'Critical'
      },
      {
        reportId: 'OIL-BLK-1002',
        rawText: 'Hot welding performed adjacent to condensate line without designated fire watch personnel on duty.',
        site: 'Digboi',
        activity: 'Pipe welding',
        prediction: 'SIF-Potential',
        confidence: 0.91,
        lifeSavingRule: 'Hot Work',
        barrierFailure: 'No Fire Watch',
        riskLevel: 'High'
      },
      {
        reportId: 'OIL-BLK-1003',
        rawText: 'Pump flange unbolted while suction valve was not tagged or mechanically locked out under pressure.',
        site: 'Moran',
        activity: 'Centrifugal pump overhaul',
        prediction: 'SIF-Potential',
        confidence: 0.96,
        lifeSavingRule: 'Energy Isolation (LOTO)',
        barrierFailure: 'LOTO Not Applied',
        riskLevel: 'Critical'
      },
      {
        reportId: 'OIL-BLK-1004',
        rawText: 'Operator observed topping up pump oil without wearing required splash goggles; system cold.',
        site: 'Naharkatiya',
        activity: 'Chemical injection pump repair',
        prediction: 'Non-SIF',
        confidence: 0.88,
        lifeSavingRule: 'Work Authorization',
        barrierFailure: 'PPE Failure',
        riskLevel: 'Low'
      },
      {
        reportId: 'OIL-BLK-1005',
        rawText: 'High pressure bleed port opened while technician was standing directly in path of gas stream.',
        site: 'Duliajan',
        activity: 'High-pressure line bleeding',
        prediction: 'SIF-Potential',
        confidence: 0.95,
        lifeSavingRule: 'Line of Fire',
        barrierFailure: 'Bypass Interlock',
        riskLevel: 'Critical'
      },
      {
        reportId: 'OIL-BLK-1006',
        rawText: 'Road tanker decanting crude oil with disconnected static earth bonding clamp and warning alarm off.',
        site: 'Jorhat',
        activity: 'Hydrocarbon tanker decanting',
        prediction: 'SIF-Potential',
        confidence: 0.92,
        lifeSavingRule: 'Bypass Safety Controls',
        barrierFailure: 'Defective Grounding',
        riskLevel: 'High'
      },
      {
        reportId: 'OIL-BLK-1007',
        rawText: 'Routine floor sweeping in turbine generator room without dust mask; no hazardous particulates.',
        site: 'Shalmari',
        activity: 'General inspection',
        prediction: 'Non-SIF',
        confidence: 0.93,
        lifeSavingRule: 'Work Authorization',
        barrierFailure: 'PPE Failure',
        riskLevel: 'Low'
      }
    ];

    return {
      records: previewRecords,
      total: 1248,
      sifCount: 183,
      highRiskCount: 291,
      nonSifCount: 774
    };
  },

  /**
   * Fetch all safety reports with optional filters
   */
  async deleteReport(id: string): Promise<boolean> {
    await delay(200);
    const idx = mockReports.findIndex(r => r.id === id);
    if (idx !== -1) {
      mockReports.splice(idx, 1);
      return true;
    }
    return false;
  },

  async completeReport(id: string): Promise<boolean> {
    await delay(200);
    const report = mockReports.find(r => r.id === id);
    if (report) {
      report.status = 'Closed';
      report.actionTaken = 'Fast-tracked completion from dashboard';
      return true;
    }
    return false;
  },

  async updateReportAction(id: string, actionTaken: string): Promise<boolean> {
    await delay(200);
    const report = mockReports.find(r => r.id === id);
    if (report) {
      report.status = 'Closed';
      report.actionTaken = actionTaken;
      return true;
    }
    return false;
  },

  async getReports(filters?: {
    search?: string;
    classification?: string;
    site?: string;
    rule?: string;
  }): Promise<SafetyReport[]> {
    await delay(250);
    let results = [...mockReports];

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      results = results.filter(r => 
        (r.reportId?.toLowerCase() || '').includes(q) ||
        (r.site?.toLowerCase() || '').includes(q) ||
        (r.activity?.toLowerCase() || '').includes(q) ||
        (r.rawText?.toLowerCase() || '').includes(q) ||
        (r.barrierFailure?.toLowerCase() || '').includes(q)
      );
    }

    if (filters?.classification && filters.classification !== 'All') {
      if (filters.classification === 'SIF Potential') {
        results = results.filter(r => r.classification === 'SIF-Potential');
      } else if (filters.classification === 'High Risk') {
        results = results.filter(r => r.riskLevel === 'High' || r.riskLevel === 'Critical');
      } else if (filters.classification === 'Medium Risk') {
        results = results.filter(r => r.riskLevel === 'Medium');
      } else if (filters.classification === 'Non-SIF') {
        results = results.filter(r => r.classification === 'Non-SIF');
      }
    }

    if (filters?.site && filters.site !== 'All Sites') {
      results = results.filter(r => r.site.includes(filters.site!));
    }

    if (filters?.rule && filters.rule !== 'All Rules') {
      results = results.filter(r => r.lifeSavingRule === filters.rule);
    }

    return results;
  },

  /**
   * Fetch top-level dashboard KPIs
   */
  async getDashboardStats(_timeframe: string = '30d'): Promise<DashboardStats> {
    await delay(150);
    // Base static values from mock design
    let sifPotential = 24;
    let highRisk = 87;
    let nonSif = 312;
    let totalReports = 423;

    // Calculate dynamically added reports from mockReports array
    // The original mockReports length is 105.
    if (mockReports.length > 105) {
      const added = mockReports.slice(0, mockReports.length - 105);
      added.forEach(r => {
        totalReports++;
        if (r.classification === 'SIF-Potential') sifPotential++;
        else if (r.riskLevel === 'High') highRisk++;
        else nonSif++;
      });
    }

    return {
      sifPotential,
      sifTrend: '+12.5%',
      highRisk,
      highRiskTrend: '+8.2%',
      nonSif,
      nonSifTrend: '-4.3%',
      totalReports,
      totalTrend: '+15.7%'
    };
  },

  /**
   * Fetch sites ranking
   */
  async getSites(): Promise<SiteSafetyProfile[]> {
    await delay(200);
    return mockSites;
  },

  /**
   * Fetch ranked barrier failures
   */
  async getBarrierFailures(): Promise<BarrierFailureProfile[]> {
    await delay(200);
    return mockBarrierFailures;
  }
};

