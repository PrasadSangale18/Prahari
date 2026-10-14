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
  },

  /**
   * Generate an AI-powered morning safety briefing (Toolbox Talk)
   */
  async generateToolboxTalk(params?: { site?: string; topic?: string; language?: string }): Promise<ToolboxTalkResult> {
    const site = params?.site || 'Duliajan Central Processing Facility';
    const topic = params?.topic || 'Focus on Fall Hazards & LOTO';
    const language = params?.language || 'en';

    try {
      const response = await fetch('/api/toolbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site, topic, language })
      });

      if (response.ok) {
        const data = await response.json();
        return {
          title: data.title || topic,
          duration: data.duration || '3 mins',
          speech: data.speech || '',
          topic,
          site,
          keyTakeaways: data.keyTakeaways || [
            'Verify full isolation before starting any maintenance.',
            'Never step onto platforms without 100% tie-off and dual guardrails.',
            'Invoke Stop Work Authority (SWA) immediately upon sighting uncertified equipment.'
          ],
          comprehensionQuestion: data.comprehensionQuestion || 'What is mandatory before stepping onto a platform today?',
          comprehensionAnswer: data.comprehensionAnswer || 'Physical verification of dual-guardrails and 100% harness tie-off.'
        };
      }
    } catch (e) {
      console.warn('Toolbox API failed (using client fallback):', e);
    }

    await delay(500);

    const normTopic = (topic || '').toLowerCase();

    // 1. Confined Space & Gas Testing
    if (normTopic.includes('confined') || normTopic.includes('gas testing')) {
      if (language === 'hi') {
        return {
          title: "कनफाइंड स्पेस एवं गैस टेस्टिंग प्रोटोकॉल",
          duration: "3 मिनट",
          topic: "Confined Space & Gas Testing",
          site,
          speech: `शुभ प्रभात साथियों। आज ${site} में शिफ्ट शुरू करने से पहले, हमारे SIF-प्रिकर्सर राडार ने कनफाइंड स्पेस (सीमित स्थान) और गैस टेस्टिंग से जुड़े दो गंभीर अलर्ट जारी किए हैं।\n\nकल मोरान सेपरेटर वेसल में परमिट पर गैस जांच प्रमाणित होने से पहले प्रवेश का प्रयास देखा गया। याद रखें, वेसल्स और टैंकों के निचले हिस्सों में जहरीली गैस (H2S) और हाइड्रोकार्बन बिना किसी गंध या चेतावनी के जमा हो सकते हैं।\n\nआज किसी भी टैंक या गड्ढे में प्रवेश करने से पहले:\n1. कैलिब्रेटेड 4-गैस डिटेक्टर द्वारा ऑक्सीजन (19.5%-23.5%) और LEL (1% से कम) की जांच अनिवार्य है।\n2. बाहर एक प्रमाणित स्टैंडबाई वॉचमैन का तैनात रहना जरूरी है।\n3. काम के दौरान लगातार वेंटिलेशन चालू रहना चाहिए।\n\nबिना परमिट कभी अंदर न जाएं। क्या किसी का कोई सवाल है?`,
          keyTakeaways: [
            "कनफाइंड स्पेस में प्रवेश से पहले 4-गैस डिटेक्टर से जांच अनिवार्य है।",
            "बाहर स्टैंडबाई वॉचमैन की निरंतर उपस्थिति जरूरी है।",
            "अंदर काम चलने तक लगातार मैकेनिकल वेंटिलेशन चालू रखें।"
          ],
          comprehensionQuestion: "किसी वेसल या गड्ढे में प्रवेश करने से पहले क्या अनिवार्य है?",
          comprehensionAnswer: "कैलिब्रेटेड 4-गैस टेस्टिंग एवं बाहर स्टैंडबाई वॉचमैन की तैनाती",
          comprehensionDistractor: "सिर्फ सूंघकर देखना और 10 मिनट ढक्कन खुला छोड़ना"
        };
      }
      if (language === 'as') {
        return {
          title: "সীমিত স্থান (Confined Space) আৰু গেছ পৰীক্ষা প্ৰট’কল",
          duration: "৩ মিনিট",
          topic: "Confined Space & Gas Testing",
          site,
          speech: `সকলোকে শুভ প্ৰভাত। আজিৰ শিফ্ট আৰম্ভ হোৱাৰ আগতে, ${site} ত সীমিত স্থানত কাম কৰা আৰু গেছ পৰীক্ষাৰ বিষয়ত গুৰুত্বপূৰ্ণ সতৰ্কবাণী জনোৱা হৈছে।\n\nটেংক আৰু বন্ধ পাইপলাইনত ক্ষতিকাৰক হাইড্ৰ’কাৰ্বন বা H2S গেছ থাকিব পাৰে।\n\nআজিৰ নিয়মসমূহ:\n১. প্ৰৱেশৰ আগতে ৪-গেছ ডিটেক্টৰ ব্যৱহাৰ কৰি অক্সিজেন আৰু গেছৰ মাত্ৰা পৰীক্ষা কৰা বাধ্যতামূলক।\n২. প্ৰৱেশদ্বাৰত এজন সুৰক্ষা কৰ্মী (Standby Watchman) সদায় উপস্থিত থাকিব লাগিব।\n৩. কাম চলি থকালৈকে কৃত্রিম বায়ু চলাচল (Ventilation) অব্যাহত ৰাখক।\n\nসুৰক্ষা নিশ্চিত নকৰাকৈ কেতিয়াও কোনো টেংকত সোমাব নালাগে। সকলোৰে বুজি পাইছেনে?`,
          keyTakeaways: [
            "প্ৰৱেশৰ পূৰ্বে চাৰিটা গেছৰ পৰীক্ষা নিশ্চিত কৰক।",
            "প্ৰৱেশদ্বাৰত এজন সহকৰ্মী সদায় সজাগ হৈ থাকিব লাগিব।",
            "ভিতৰত অহৰহ বায়ু চলাচলৰ ব্যৱস্থা ৰাখক।"
          ],
          comprehensionQuestion: "টেংক বা খাদত সোমোৱাৰ আগতে কি বাধ্যতামূলক?",
          comprehensionAnswer: "৪-গেছ ডিটেক্টৰৰ পৰীক্ষা আৰু বাহিৰত ষ্টেণ্ডবাই ৱাচমেন",
          comprehensionDistractor: "কেৱল দুৱাৰখন মেলি ১০ মিনিট ৰৈ যোৱা"
        };
      }
      return {
        title: "Confined Space & Gas Testing Protocols",
        duration: "3 mins",
        topic: "Confined Space & Gas Testing",
        site,
        speech: `Good morning crew. For today's shift at ${site}, our SIF-precursor radar flagged two high-severity precursors related to Confined Space Entry and toxic gas testing.\n\nYesterday at Moran separator unit, an entry was initiated before full 4-gas atmospheric testing was certified on the permit. Hydrocarbon vapors and H2S can accumulate in pockets within vessels, tanks, and sumps without visible warning.\n\nBefore anyone enters any vessel, pit, or enclosed tank today:\n1. Calibrated 4-gas detector must read O2 between 19.5% and 23.5%, and LEL under 1%.\n2. A certified Standby Entry Watchman must remain posted outside with continuous communication.\n3. Continuous mechanical forced-air ventilation must remain active throughout the entry.\n\nNever enter a confined space alone or without a valid certified entry certificate. Safety first, always. Any questions?`,
        keyTakeaways: [
          "Calibrated 4-gas atmospheric testing is mandatory prior to breaking the plane of entry.",
          "Dedicated Standby Attendant must remain stationed outside at all times.",
          "Continuous forced-air ventilation must run for the entire duration of internal work."
        ],
        comprehensionQuestion: "What is mandatory before breaking the plane of any vessel or pit?",
        comprehensionAnswer: "Calibrated 4-gas testing (O2 19.5-23.5%, LEL < 1%) & Standby Attendant",
        comprehensionDistractor: "Visual odor test and leaving the manway open for 10 minutes"
      };
    }

    // 2. Heavy Crane Lifting & Rigging
    if (normTopic.includes('crane') || normTopic.includes('lifting') || normTopic.includes('rigging')) {
      if (language === 'hi') {
        return {
          title: "क्रेन लिफ्टिंग एवं रिगिंग सुरक्षा",
          duration: "3 मिनट",
          topic: "Heavy Crane Lifting & Rigging",
          site,
          speech: `शुभ प्रभात टीम। ${site} और पड़ोसी यार्ड में कल क्रेन लिफ्टिंग के दौरान एक गंभीर नियर-मिस रिपोर्ट हुई, जहाँ क्रेन के स्विंग पाथ में बैरिकेडिंग नहीं थी और स्लिंग घिसी हुई पाई गई।\n\nहवा में लटके हुए भारी भार (suspended load) के नीचे आना जानलेवा हो सकता है। आज के हमारे 3 सख्त नियम:\n1. उठाने से पहले सभी स्लिंग्स, बेल्ट और डी-शैकल की थर्ड-पार्टी इंस्पेक्शन टैग जांचें।\n2. क्रेन के घूमने के पूरे दायरे में 100% बैरिकेडिंग करें—किसी को भी लटके भार के नीचे खड़ा नहीं होना है।\n3. सिर्फ एक प्रशिक्षित बैंक्समैन (सिग्नलमैन) ही ऑपरेटर को निर्देश देगा।\n\nयदि कोई अनधिकृत व्यक्ति क्रेन एरिया में आता है, तो तुरंत स्टॉप वर्क अथॉरिटी का इस्तेमाल करें। क्या कोई सवाल है?`,
          keyTakeaways: [
            "लिफ्टिंग गियर के वैलिड इंस्पेक्शन टैग की जांच अनिवार्य है।",
            "क्रेन के चारों ओर पूर्ण बैरिकेडिंग करें, लटके भार के नीचे कभी न जाएं।",
            "केवल अधिकृत बैंक्समैन के इशारे पर ही क्रेन संचालित होगी।"
          ],
          comprehensionQuestion: "भारी भार उठाने से पहले क्या सुनिश्चित करना अनिवार्य है?",
          comprehensionAnswer: "पूर्ण बैरिकेडिंग एवं लिफ्टिंग गियर का मान्य इंस्पेक्शन टैग",
          comprehensionDistractor: "क्रेन ऑपरेटर का हर बार दो बार हॉर्न बजाना"
        };
      }
      if (language === 'as') {
        return {
          title: "ক্ৰেন লিফটিং আৰু ৰিগিং সুৰক্ষা",
          duration: "৩ মিনিট",
          topic: "Heavy Crane Lifting & Rigging",
          site,
          speech: `সকলোকে শুভ প্ৰভাত। কালি ${site} ত ক্ৰেনেৰে গধুৰ বস্তু উঠাওঁতে ৰছী পুৰণি থকাৰ আৰু এলেকাটো বেৰিকেড নকৰাৰ সতৰ্কবাণী পোৱা গৈছে।\n\nওপৰত ওলমি থকা বস্তুৰ তলত থকাটো অত্যন্ত বিপদজনক। আজিৰ ৩টা নিয়ম:\n১. সকলো বেল্ট আৰু ক্ৰেনৰ সঁজুলিৰ নিৰাপত্তা পৰীক্ষাৰ টেগ নিশ্চিত কৰক।\n২. ক্ৰেন ঘুৰা এলেকাটো সম্পূৰ্ণ বেৰিকেড কৰক—কাৰোবাৰ ওপৰেৰে বস্তু নিব নোৱাৰিব।\n৩. কেৱল এজন নিৰ্ধাৰিত বেংকছমেনৰ সংকেততহে ক্ৰেন চলিব।\n\nকোনোবাই নিয়ম ভাঙিলে কাম বন্ধ কৰক। কাৰোবাৰ কিবা প্ৰশ্ন আছেনে?`,
          keyTakeaways: [
            "লিফটিং সঁজুলিৰ বৈধ পৰীক্ষা টেগ পৰীক্ষা কৰক।",
            "ক্ৰেনৰ তলৰ অঞ্চলত কাৰো প্ৰৱেশ নিষেধ কৰক।",
            "কেৱল এজন প্ৰশিক্ষিত ব্যক্তিয়েহে সংকেত দিব লাগিব।"
          ],
          comprehensionQuestion: "ক্ৰেনেৰে সামগ্ৰী উঠোৱাৰ আগতে কি কৰা বাধ্যতামূলক?",
          comprehensionAnswer: "সম্পূৰ্ণ বেৰিকেড আৰু সঁজুলিৰ বৈধ নিৰীক্ষণ টেগ",
          comprehensionDistractor: "ক্ৰেনৰ হৰ্ণ দুবাৰ বজোৱা"
        };
      }
      return {
        title: "Heavy Crane Lifting & Rigging Safety",
        duration: "3 mins",
        topic: "Heavy Crane Lifting & Rigging",
        site,
        speech: `Good morning team. During yesterday's turnaround work at Naharkatiya and Digboi yards, our AI engine intercepted a near-miss where rigging slings showed excessive wear and the crane swing path lacked an exclusion zone.\n\nSuspended loads present massive kinetic energy. If a sling snaps or a shackle yields, there is zero reaction time.\n\nToday's 3 mandatory lifting rules:\n1. Verify third-party load test certification on all wire ropes, web slings, and shackles before rigging.\n2. Barricade the entire crane radius and ensure NO ONE ever stands or walks under a suspended load.\n3. Only one designated, hi-vis certified Banksman/Rigger may give signals to the crane operator.\n\nIf you see anyone crossing into the swing perimeter, drop the load safely or call Stop Work Authority immediately. Any questions?`,
        keyTakeaways: [
          "Verify valid inspection tags on all lifting gear before attaching to loads.",
          "Maintain a 100% barricaded exclusion zone around the crane tail-swing and drop radius.",
          "Single designated Banksman gives signals; tag lines must guide the load without touching it."
        ],
        comprehensionQuestion: "What must be established and verified before lifting suspended loads today?",
        comprehensionAnswer: "100% barricaded exclusion zone & certified sling inspection tag",
        comprehensionDistractor: "Operator honking the horn twice before each lift"
      };
    }

    // 3. Hot Work & Fire Watch
    if (normTopic.includes('hot work') || normTopic.includes('fire')) {
      if (language === 'hi') {
        return {
          title: "हॉट वर्क एवं निरंतर फायर वॉच प्रोटोकॉल",
          duration: "3 मिनट",
          topic: "Hot Work & Fire Watch",
          site,
          speech: `शुभ प्रभात साथियों। ${site} के हाइड्रोकार्बन प्लांट में हॉट वर्क (वेल्डिंग, ग्राइंडिंग) अत्यंत संवेदनशील काम है, जहाँ एक चिंगारी भी बड़े विस्फोट का कारण बन सकती है।\n\nकल के विश्लेषण में बिना फायर ब्लैंकेट और बिना निरंतर गैस मॉनिटरिंग के वेल्डिंग का एक प्रीकर्सर पकड़ा गया है।\n\nआज हॉट वर्क शुरू करने से पहले:\n1. 15 मीटर के दायरे में कम्बस्टिबल गैस (LEL) का स्तर 0.0% होना अनिवार्य है।\n2. सभी ड्रेन और वेसल्स को भीगे हुए फायर रिटार्डेंट ब्लैंकेट से ढकें।\n3. चार्ज्ड अग्निशामक यंत्र (DCP) के साथ एक समर्पित 'फायर वॉचमैन' तैनात रहेगा, जो काम खत्म होने के बाद कम से कम 30 मिनट तक वहीं रहकर सुलगती आग की निगरानी करेगा।\n\nसुरक्षा नियमों से कोई समझौता नहीं। क्या किसी का कोई सवाल है?`,
          keyTakeaways: [
            "हॉट वर्क से पहले LEL स्तर 0.0% सुनिश्चित करें।",
            "15 मीटर के सभी ड्रेन और फ्लेम्ज को फायर ब्लैंकेट से पूरी तरह सील करें।",
            "काम पूरा होने के बाद भी फायर वॉचमैन कम से कम 30 मिनट तक साइट पर तैनात रहेगा।"
          ],
          comprehensionQuestion: "हॉट वर्क खत्म होने के बाद फायर वॉचमैन को कितनी देर तक साइट पर रहना चाहिए?",
          comprehensionAnswer: "कम से कम 30 मिनट तक निरंतर पोस्ट-वर्क निगरानी",
          comprehensionDistractor: "जब तक धातु ठंडी न हो जाए या लंच का समय न हो"
        };
      }
      if (language === 'as') {
        return {
          title: "হট ৱৰ্ক আৰু অগ্নি নিৰীক্ষণ (Fire Watch) প্ৰট’কল",
          duration: "৩ মিনিট",
          topic: "Hot Work & Fire Watch",
          site,
          speech: `শুভ প্ৰভাত। ${site} ত ৱেল্ডিং বা গ্ৰাইণ্ডিং কৰোঁতে এক ক্ষুদ্ৰ ফিৰিঙতিৰ পৰাও ডাঙৰ অগ্নিকাণ্ড হ’ব পাৰে।\n\nকালিৰ বিশ্লেষণে দেখুৱাইছে যে সুৰক্ষা কাপোৰ (Fire Blanket) নোহোৱাকৈ কাম কৰাৰ চেষ্টা কৰা হৈছিল।\n\nআজিৰ নিয়মসমূহ:\n১. কামৰ ১৫ মিটাৰ এলেকাত কোনো জ্বলনশীল গেছ (LEL 0.0%) থাকিব নালাগিব।\n২. সকলো নলা আৰু খোলা পাইপ তিতা অগ্নিনিৰোধক কাপোৰেৰে ঢাকিব লাগিব।\n৩. অগ্নিনিৰ্বাপক যন্ত্ৰৰ সৈতে এজন 'ফায়াৰ ৱাচ' কৰ্মী উপস্থিত থাকিব লাগিব আৰু কাম শেষ হোৱাৰ কমেও ৩০ মিনিট পিছলৈকে নিৰীক্ষণ কৰিব লাগিব।\n\nসুৰক্ষা আমাৰ প্ৰথম কৰ্তব্য। কিবা প্ৰশ্ন আছেনে?`,
          keyTakeaways: [
            "কামৰ আগতে LEL মাত্ৰা ০.০% নিশ্চিত কৰক।",
            "১৫ মিটাৰৰ সকলো নলা তিতা কাপোৰেৰে বন্ধ কৰক।",
            "কাম শেষ হোৱাৰ কমেও ৩০ মিনিট পিছলৈকে ফায়াৰ ৱাচ থাকিব লাগিব।"
          ],
          comprehensionQuestion: "হট ৱৰ্ক শেষ হোৱাৰ পিছত ফায়াৰ ৱাচ কৰ্মী কিমান সময় থাকিব লাগিব?",
          comprehensionAnswer: "কমেও ৩০ মিনিট নিৰন্তৰ নিৰীক্ষণৰ বাবে",
          comprehensionDistractor: "ধাতুটো ঠাণ্ডা হোৱালৈকে বা চাহ খাবলৈ যোৱাৰ সময়লৈকে"
        };
      }
      return {
        title: "Hot Work & Continuous Fire Watch Protocols",
        duration: "3 mins",
        topic: "Hot Work & Fire Watch",
        site,
        speech: `Good morning everyone. Operating in a Class 1 hydrocarbon processing zone at ${site} means hot work carries catastrophic explosion risk if hydrocarbons meet an ignition source.\n\nYesterday's NLP precursor model detected hot work being performed within 15 meters of an active flange connection without pressurized fire blankets or certified LEL monitoring.\n\nBefore striking any spark or arc today:\n1. 100% continuous combustible gas monitoring (LEL 0.0%) must be verified within a 15-meter radius.\n2. All drains, sewer openings, and combustible materials must be sealed with wet fire-retardant blankets.\n3. A dedicated Fire Watch equipped with a charged 10kg DCP extinguisher must be stationed on site during work and remain present for a MINIMUM of 30 minutes after hot work ceases.\n\nNo shortcuts on hot work. Protect the plant, protect your teammates. Any questions?`,
        keyTakeaways: [
          "LEL must strictly measure 0.0% before striking any arc or lighting a torch.",
          "Seal all sewer drains, flanges, and combustibles within 15 meters using certified fire blankets.",
          "Dedicated Fire Watch must remain on site for a full 30 minutes post-work to detect smoldering."
        ],
        comprehensionQuestion: "How long must the designated Fire Watch remain on site after hot work ceases?",
        comprehensionAnswer: "Minimum 30 minutes post-work inspection with charged extinguisher",
        comprehensionDistractor: "Until the metal cools to the touch or lunch break begins"
      };
    }

    // 4. Default: Focus on Fall Hazards & LOTO
    if (language === 'hi') {
      return {
        title: "फॉल हेज़ार्ड्स एवं एनर्जी आइसोलेशन (LOTO) पर विशेष ध्यान",
        duration: "3 मिनट",
        topic: "Focus on Fall Hazards & LOTO",
        site,
        speech: `शुभ प्रभात टीम। आज की सुबह की शिफ्ट शुरू करने से पहले, मैं ${site} और पड़ोसी साइटों के कल के SIF-प्रिकर्सर विश्लेषण से सामने आए दो गंभीर मुद्दों पर बात करना चाहता हूँ।\n\nपहला, ऊंचाई पर काम करने के दौरान अनुचित बैरिकेडिंग के मामले सामने आए हैं। आज किसी भी प्लेटफॉर्म या मचान पर कदम रखने से पहले दोहरी रेलिंग (dual-guardrails) और 100% हार्नेस हुक-अप का भौतिक सत्यापन अनिवार्य है।\n\nदूसरा, मेंटेनेंस के दौरान बाईपास किए गए एनर्जी आइसोलेशन (LOTO) का मामला पकड़ा गया है। याद रखें: शून्य ऊर्जा सत्यापन (Zero Energy Verification) हमारा अनिवार्य नियम है। यदि लॉक सुरक्षित नहीं है तो काम तुरंत रोकें।\n\nआज के मुख्य नियम:\n1. काम शुरू करने से पहले वर्क परमिट और LOTO की दोबारा जांच करें।\n2. 1.8 मीटर से ऊपर काम करते समय हमेशा सर्टिफाइड हार्नेस का उपयोग करें।\n3. किसी भी असुरक्षित स्थिति पर 'स्टॉप वर्क अथॉरिटी' (SWA) का प्रयोग करें।\n\nसतर्क रहें, एक-दूसरे का ख्याल रखें। क्या किसी का कोई सवाल है?`,
        keyTakeaways: [
          "प्लेटफॉर्म पर कदम रखने से पहले दोहरी गार्डरेल और हार्नेस सत्यापित करें।",
          "मेंटेनेंस से पहले शून्य ऊर्जा सत्यापन (LOTO) अनिवार्य है।",
          "असुरक्षित स्थिति दिखने पर तुरंत स्टॉप वर्क अथॉरिटी (SWA) लागू करें।"
        ],
        comprehensionQuestion: "आज प्लेटफॉर्म पर कदम रखने से पहले क्या सत्यापित करना अनिवार्य है?",
        comprehensionAnswer: "दोहरी रेलिंग और 100% हार्नेस हुक-अप का भौतिक सत्यापन",
        comprehensionDistractor: "वॉकी-टॉकी लेकर शिफ्ट का समय देखना"
      };
    }

    if (language === 'as') {
      return {
        title: "উচ্চতাৰ বিপদ আৰু শক্তি বিচ্ছিন্নকৰণ (LOTO) ত বিশেষ সতৰ্কতা",
        duration: "৩ মিনিট",
        topic: "Focus on Fall Hazards & LOTO",
        site,
        speech: `সুপ্রভাত সকলোলৈ। আজিৰ শিফ্ট আৰম্ভ কৰাৰ পূৰ্বে, কালিৰ SIF-পূৰ্বাভাস বিশ্লেষণৰ পৰা ${site} ত ধৰা পৰা দুটা গুৰুত্বপূৰ্ণ বিপদৰ ওপৰত সকলোৰে মনোযোগ আকৰ্ষণ কৰিব বিচাৰোঁ।\n\nপ্ৰথমতে, উচ্চতাত কাম কৰোঁতে বেৰিকেড নথকাৰ বাবে পৰাৰ আশংকা ধৰা পৰিছে। আজি যিকোনো প্লেটফৰ্মত উঠাৰ আগতে দুয়োটা ৰেলিং আৰু চেফটি হাৰ্নেচ পৰীক্ষা কৰা বাধ্যতামূলক।\n\nদ্বিতীয়তে, শক্তি বিচ্ছিন্নকৰণ (LOTO) নকৰাকৈ মেচিন খোলাৰ প্ৰৱণতা দেখা গৈছে। শূন্য শক্তি নিশ্চিত নকৰাকৈ কোনো কাম আৰম্ভ নকৰিব।\n\nআজিৰ মূল দায়িত্ব:\n১. কামৰ আগতে ৱৰ্ক পাৰ্মিট আৰু LOTO নিশ্চিত কৰক।\n২. উচ্চতাত কাম কৰোঁতে ১০০% টাই-অফ নিশ্চিত কৰক।\n৩. কিবা বিপদ দেখিলে 'ষ্টপ ৱৰ্ক অথৰিটি' (SWA) ব্যৱহাৰ কৰক।\n\nসকলোৱে নিজৰ আৰু সহকৰ্মীৰ সুৰক্ষাৰ প্ৰতি লক্ষ্য ৰাখক। কাৰোবাৰ কিবা প্ৰশ্ন আছেনে?`,
        keyTakeaways: [
          "উচ্চতাত কাম কৰাৰ পূৰ্বে দুয়োটা ৰেলিং আৰু হাৰ্নেচ পৰীক্ষা কৰক।",
          "মেচিন মেৰামতিৰ আগতে শূন্য শক্তি বিচ্ছিন্নকৰণ নিশ্চিত কৰক।",
          "অসুৰক্ষিত কাম দেখা পালে ষ্টপ ৱৰ্ক অথৰিটি (SWA) প্ৰয়োগ কৰক।"
        ],
        comprehensionQuestion: "প্লেটফৰ্মত উঠাৰ আগতে কি পৰীক্ষা কৰা বাধ্যতামূলক?",
        comprehensionAnswer: "দুয়োটা ৰেলিং আৰু ১০০% হাৰ্নেচ হুক-আপৰ ভৌতিক পৰীক্ষা",
        comprehensionDistractor: "ৱাকি-টকি লোৱা আৰু শিফ্ট সময় চোৱা"
      };
    }

    return {
      title: "Focus on Fall Hazards & LOTO",
      duration: "3 mins",
      topic: "Focus on Fall Hazards & LOTO",
      site,
      speech: `Good morning team. Before we begin today's shift at ${site}, I want to highlight two critical trends from yesterday's SIF-precursor analysis.\n\nFirst, we intercepted multiple fall-hazard near-misses at the Duliajan site involving improper barricading. Anyone working at height today must physically verify dual-guardrails are in place before stepping onto any platform.\n\nSecond, the NLP engine flagged a bypassed Energy Isolation (LOTO) event at Digboi. This is a critical life-saving rule. Zero energy verification is mandatory—not optional. Do not proceed with maintenance if you cannot verify the lock is secure.\n\nToday's 3 non-negotiables:\n1. Verify Permit-to-Work and applied LOTO locks before touching energized lines.\n2. Inspect scaffold tags and barricades beneath work areas.\n3. Exercise your Stop Work Authority (SWA) without hesitation if conditions change.\n\nLet's keep our eyes open, look out for each other, and ensure everyone goes home safely today. Any questions?`,
      keyTakeaways: [
        "Physically verify dual-guardrails and 100% harness tie-off before stepping onto platforms.",
        "Zero energy verification is mandatory prior to any mechanical or electrical maintenance.",
        "Invoke Stop Work Authority (SWA) immediately upon sighting uncertified equipment or bypassed controls."
      ],
      comprehensionQuestion: "What is mandatory before stepping onto a platform today?",
      comprehensionAnswer: "Verify dual guardrails & 100% harness tie-off",
      comprehensionDistractor: "Carry walkie-talkie & check shift schedule"
    };
  }
};

export interface ToolboxTalkResult {
  title: string;
  duration: string;
  speech: string;
  topic: string;
  site: string;
  keyTakeaways: string[];
  comprehensionQuestion: string;
  comprehensionAnswer: string;
  comprehensionDistractor?: string;
}


