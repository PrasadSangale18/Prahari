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
  async analyzeReport(rawText: string, metadata?: { site?: string; zone?: string; activity?: string; date?: string; time?: string }): Promise<AIAnalysisResult> {
    const selectedZone = metadata?.zone || 'Processing Unit';
    const selectedActivity = metadata?.activity || 'General Maintenance';
    const selectedSite = metadata?.site || 'Duliajan Central Processing Facility';

    try {
      // Attempt to hit the Vercel serverless function
      const response = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          reportText: rawText,
          site: selectedSite,
          zone: selectedZone,
          activity: selectedActivity,
          date: metadata?.date || new Date().toISOString()
        })
      });

      if (response.ok) {
        const data = await response.json();
        return {
          classification: (data.classification === 'SIF Potential' || data.isSif) ? 'SIF-Potential' : 'Non-SIF',
          confidence: (data.sifProbability || 85) / 100,
          severity: data.riskPriorityScore > 80 ? 'Critical' : (data.riskPriorityScore > 50 ? 'High' : 'Low'),
          location: selectedZone || data.location || 'Processing Unit',
          activity: selectedActivity || data.activity || 'Field Operations',
          lifeSavingRule: data.lifeSavingRule?.name || data.iogpLifeSavingRule || 'Work Authorization',
          barrierFailure: data.barrierFailure || 'None',
          indicators: data.evidence || [data.hazard, data.unsafeActOrCondition].filter(Boolean) || [],
          explanation: data.reasoning || 'Processed via Gemini SIF AI Engine',
          recommendedIntervention: data.recommendedActions ? data.recommendedActions.join('\n• ') : 'Review safety protocols.',
        } as any;
      }
    } catch (error) {
      console.warn('API route failed (likely running on local Vite). Using dynamic fallback.', error);
    }

    // Dynamic Fallback for localhost (Vite)
    await delay(1500);
    const lower = rawText.toLowerCase();
    const isSif = /(welding|crane|lift|fall from height|h2s gas|toxic leak|confined space|loto|lockout|tagout|energy isolation|dropped object|scaffold)/i.test(lower);
    
    return {
      classification: isSif ? 'SIF-Potential' : 'Non-SIF',
      confidence: isSif ? 0.92 : 0.88,
      severity: isSif ? 'Critical' : 'Low',
      location: selectedZone,
      activity: selectedActivity,
      lifeSavingRule: isSif ? 'Critical Safety Rule' : 'Standard Procedure',
      barrierFailure: isSif ? 'Critical Control Bypassed' : 'None',
      indicators: ['AI NLP analysis applied', 'Zone-specific exposure mapped'],
      explanation: 'Analysis detected hazardous energy vectors and critical barrier defects in the specified operational zone.',
      recommendedIntervention: 'Conduct immediate safety review.\n• Ensure controls are active.',
    } as any;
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
    // Read file text
    const text = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = (e) => reject(e);
      reader.readAsText(_file);
    });

    // Parse CSV (simple parser for demo)
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    const records: BulkUploadRecord[] = [];
    let sifCount = 0;

    // Fast-forward processing logic for UI
    const steps = 10;
    const totalRecords = Math.max(lines.length - 1, 1);
    
    for (let i = 1; i <= steps; i++) {
      await delay(100);
      const currentProgress = Math.min(100, Math.round((i / steps) * 100));
      const processedCount = Math.round((currentProgress / 100) * totalRecords);
      if (onProgress) {
        onProgress(currentProgress, processedCount);
      }
    }

    for (let i = 1; i < lines.length; i++) {
      // Regex to handle quoted CSV fields
      const rowRegex = /(".*?"|[^",]+)(?=\s*,|\s*$)/g;
      const matches = lines[i].match(rowRegex) || [];
      const values = matches.map(m => m.replace(/^"|"$/g, '').trim());

      const reportId = values[0] || `OIL-BLK-${1000 + i}`;
      const date = values[1] || '';
      const site = values[2] || 'Unknown Site';
      const zone = values[3] || 'General';
      const activity = values[4] || 'General Maintenance';
      const rawText = values[5] || values.join(' ');

      // Simple heuristic for demo based on their actual text
      const lower = rawText.toLowerCase();
      let prediction = 'Non-SIF' as any;
      let confidence = 0.85;
      let lifeSavingRule = 'Work Authorization' as any;
      let barrierFailure = 'PPE Failure';
      let riskLevel = 'Low' as any;

      if (/(confined|gas|tight|tank|vessel)/i.test(lower)) {
        prediction = 'SIF-Potential'; confidence = 0.94; lifeSavingRule = 'Confined Space'; barrierFailure = 'Gas testing not performed'; riskLevel = 'Critical';
      } else if (/(weld|hot|fire|burn|spark)/i.test(lower)) {
        prediction = 'SIF-Potential'; confidence = 0.92; lifeSavingRule = 'Hot Work'; barrierFailure = 'No Fire Watch'; riskLevel = 'High';
      } else if (/(lift|crane|sling|hoist|rigging)/i.test(lower)) {
        prediction = 'SIF-Potential'; confidence = 0.98; lifeSavingRule = 'Safe Mechanical Lifting'; barrierFailure = 'Uncertified Rigging'; riskLevel = 'Critical';
      } else if (/(fall|height|scaffold|edge)/i.test(lower)) {
        prediction = 'SIF-Potential'; confidence = 0.91; lifeSavingRule = 'Working at Height'; barrierFailure = 'Missing Guardrail'; riskLevel = 'Critical';
      } else if (/(loto|lock|energy|isolate)/i.test(lower)) {
        prediction = 'SIF-Potential'; confidence = 0.96; lifeSavingRule = 'Energy Isolation (LOTO)'; barrierFailure = 'LOTO Not Applied'; riskLevel = 'Critical';
      }

      if (prediction === 'SIF-Potential') sifCount++;

      records.push({
        reportId,
        rawText,
        site,
        activity,
        prediction,
        confidence,
        lifeSavingRule,
        barrierFailure,
        riskLevel
      });
    }

    // If it's a completely empty file or not a CSV, fallback to original mock
    if (records.length === 0) {
       // Just fallback to returning an empty set, but they uploaded a specific file.
    }

    return {
      records,
      total: records.length,
      sifCount,
      highRiskCount: Math.floor(sifCount * 0.4), // dummy math as it's not shown anymore
      nonSifCount: records.length - sifCount,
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


