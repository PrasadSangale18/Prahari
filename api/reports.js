import fs from 'fs';
import path from 'path';

// Optional Supabase integration if environment variables are set
let supabase = null;
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (supabaseUrl && supabaseKey && !supabaseUrl.includes('mock')) {
  try {
    const { createClient } = await import('@supabase/supabase-js');
    supabase = createClient(supabaseUrl, supabaseKey);
  } catch (err) {
    console.warn('Failed to initialize Supabase client:', err);
  }
}

// In-memory / serverless file fallback storage path in /tmp
const STORAGE_FILE = path.join('/tmp', 'prahari_server_reports.json');

function readLocalStore() {
  try {
    if (fs.existsSync(STORAGE_FILE)) {
      const data = fs.readFileSync(STORAGE_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.warn('Could not read from /tmp storage:', err);
  }
  return [];
}

function writeLocalStore(reports) {
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(reports, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not write to /tmp storage:', err);
  }
}

// Global in-memory cache to survive warm lambda invocations
let memoryReports = readLocalStore();

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // 1. GET - Retrieve persisted reports
    if (req.method === 'GET') {
      if (supabase) {
        try {
          const { data, error } = await supabase
            .from('safety_reports')
            .select('*')
            .order('created_at', { ascending: false });

          if (!error && Array.isArray(data)) {
            return res.status(200).json({ success: true, source: 'supabase', reports: data });
          }
        } catch (dbErr) {
          console.warn('Supabase fetch failed, falling back to local memory:', dbErr);
        }
      }

      const localReports = readLocalStore();
      const merged = [...memoryReports];
      localReports.forEach(r => {
        if (!merged.some(m => m.id === r.id)) {
          merged.push(r);
        }
      });
      return res.status(200).json({ success: true, source: 'local', reports: merged });
    }

    // 2. POST - Create and save a new safety report
    if (req.method === 'POST') {
      const report = req.body;
      if (!report || (!report.rawText && !report.explanation)) {
        return res.status(400).json({ success: false, error: 'Invalid report payload' });
      }

      const idNum = Math.floor(1000 + Math.random() * 9000);
      const savedReport = {
        id: report.id || `OIL-HSE-${new Date().getFullYear()}-${idNum}`,
        reportId: report.reportId || report.id || `OIL-HSE-${new Date().getFullYear()}-${idNum}`,
        date: report.date || new Date().toISOString().split('T')[0],
        site: report.site || 'Duliajan Central Processing Facility',
        location: report.location || report.zone || 'Processing Unit',
        activity: report.activity || 'Field Operations',
        classification: report.classification || 'Non-SIF',
        confidence: typeof report.confidence === 'number' ? report.confidence : 0.92,
        riskLevel: report.riskLevel || report.severity || 'High',
        lifeSavingRule: report.lifeSavingRule || 'Work Authorization',
        barrierFailure: report.barrierFailure || 'None',
        rawText: report.rawText || '',
        indicators: Array.isArray(report.indicators) ? report.indicators : [],
        explanation: report.explanation || 'Processed via Prahari Safety-NLP Engine.',
        recommendedIntervention: report.recommendedIntervention || 'Enforce safety compliance controls.',
        status: report.status || 'Open',
        priority: report.priority || (report.classification === 'SIF-Potential' ? 'P1 - Critical' : 'P3 - Low'),
        reportedBy: report.reportedBy || 'Shift Safety Supervisor',
        created_at: new Date().toISOString()
      };

      // Try Supabase insert if available
      if (supabase) {
        try {
          const { error } = await supabase
            .from('safety_reports')
            .upsert([savedReport], { onConflict: 'id' });
          if (error) {
            console.warn('Supabase upsert warning:', error.message);
          }
        } catch (dbErr) {
          console.warn('Supabase insert failed:', dbErr);
        }
      }

      // Save to memory and local /tmp store
      memoryReports = [savedReport, ...memoryReports.filter(r => r.id !== savedReport.id)];
      writeLocalStore(memoryReports);

      return res.status(201).json({
        success: true,
        message: 'Report saved to database successfully',
        report: savedReport
      });
    }

    // 3. PATCH - Update report (status, actionTaken, etc.)
    if (req.method === 'PATCH') {
      const { id, updates } = req.body;
      if (!id) {
        return res.status(400).json({ success: false, error: 'Missing report id' });
      }

      if (supabase) {
        try {
          await supabase.from('safety_reports').update(updates).eq('id', id);
        } catch (dbErr) {
          console.warn('Supabase update error:', dbErr);
        }
      }

      memoryReports = memoryReports.map(r => r.id === id ? { ...r, ...updates } : r);
      writeLocalStore(memoryReports);

      return res.status(200).json({ success: true, id, updates });
    }

    // 4. DELETE - Remove report
    if (req.method === 'DELETE') {
      const { id } = req.body || req.query;
      if (!id) {
        return res.status(400).json({ success: false, error: 'Missing report id' });
      }

      if (supabase) {
        try {
          await supabase.from('safety_reports').delete().eq('id', id);
        } catch (dbErr) {
          console.warn('Supabase delete error:', dbErr);
        }
      }

      memoryReports = memoryReports.filter(r => r.id !== id);
      writeLocalStore(memoryReports);

      return res.status(200).json({ success: true, message: `Report ${id} removed` });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API /reports error:', error);
    return res.status(500).json({ success: false, error: error.message || 'Internal server error' });
  }
}
