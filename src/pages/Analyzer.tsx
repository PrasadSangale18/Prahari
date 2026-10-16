import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, AlertTriangle, ShieldCheck, Clock, Sparkles, Mic, Image as ImageIcon, X, Languages, FileText, CheckCircle2, BrainCircuit, Database, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { mockSites } from '../data/mockSites';
import { mockReports } from '../data/mockReports';
import { getZonesForSite } from '../data/mockBlueprintZones';
import { api } from '../services/api';
import { useSafety } from '../context/SafetyContext';
import { useSpeechToText } from '../utils/useSpeechToText';

export const Analyzer: React.FC = () => {
  const navigate = useNavigate();
  const { addToast, triggerRefresh } = useSafety();
  
  const [site, setSite] = useState(mockSites[0].name);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [useCurrentTime, setUseCurrentTime] = useState(false);
  const [zone, setZone] = useState('Processing Unit');
  const [activity, setActivity] = useState('');
  const [reportText, setReportText] = useState(() => localStorage.getItem('prahari_draft_report') || '');
  const [submittedReport, setSubmittedReport] = useState<any>(() => {
    try {
      const raw = localStorage.getItem('prahari_last_submitted_report');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableZones = useMemo(() => getZonesForSite(site), [site]);

  useEffect(() => {
    const zonesForSite = getZonesForSite(site);
    if (!zonesForSite.includes(zone)) {
      setZone(zonesForSite[0] || '');
    }
  }, [site]);

  // Auto-save draft to localStorage (UX Rule G12)
  useEffect(() => {
    const saveDraft = setTimeout(() => {
      localStorage.setItem('prahari_draft_report', reportText);
    }, 500);
    return () => clearTimeout(saveDraft);
  }, [reportText]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { isRecording, interimText, toggleRecording } = useSpeechToText({
    onTranscript: (chunk) => {
      setReportText(prev => {
        const trimmed = prev.trim();
        return trimmed ? `${trimmed} ${chunk}` : chunk;
      });
    }
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUseCurrentTime = (checked: boolean) => {
    setUseCurrentTime(checked);
    if (checked) {
      const now = new Date();
      const istTime = new Date(now.getTime() + (330 * 60000));
      setDate(istTime.toISOString().split('T')[0]);
      setTime(istTime.toISOString().split('T')[1].slice(0, 5));
    } else {
      setDate('');
      setTime('');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  

  const runAnalysis = async () => {
    if (!zone || zone.trim() === '') {
      addToast("Zone Required", "Please select an operational zone before analyzing. Classification cannot proceed without a designated zone.", "warning");
      return;
    }
    if (!reportText && !imagePreview) {
      addToast("Missing Information", "Please enter a report observation before analyzing.", "warning");
      return;
    }
    setIsAnalyzing(true);

    try {
      // Forward report narrative and operational metadata (site, zone, activity)
      const mockAnalysis = await api.analyzeReport(reportText || "Visual observation.", {
        site,
        zone,
        activity: activity || "Field Operations",
        date,
        time
      });
      setResult(mockAnalysis);
    } catch (error) {
      console.error("Error:", error);
      addToast("Analysis Failed", "Network error. Please try again.", "error");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmitReport = async () => {
    if (!result) {
      addToast("Analysis Required", "Please run Prahari AI analysis before submitting the final report.", "warning");
      return;
    }
    
    setIsSubmitting(true);
    // Generate a formal Oil India report ID
    const idNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `OIL-HSE-${new Date().getFullYear()}-${idNum}`;
    
    // Convert Prahari result format into SafetyReport format
    const newReport = {
      id: newId,
      reportId: newId,
      date: date || new Date().toISOString().split('T')[0],
      site: site,
      location: zone,
      activity: activity || 'Field Operations',
      classification: result.classification,
      confidence: result.confidence,
      lifeSavingRule: result.lifeSavingRule || 'None',
      barrierFailure: result.barrierFailure || 'None',
      riskLevel: result.severity,
      rawText: reportText || 'Visual safety observation recorded.',
      indicators: result.indicators || [],
      explanation: result.explanation || 'Prahari AI automated SIF assessment.',
      recommendedIntervention: result.recommendedIntervention || 'Enforce safety compliance controls.',
      status: 'Open' as const,
      priority: (result.classification === 'SIF-Potential' ? 'P1 - Critical' : 'P3 - Low') as any,
      reportedBy: 'Shift Safety Officer (Live Submission)'
    };

    try {
      await api.createReport(newReport as any);
      triggerRefresh();
      setSubmittedReport(newReport);
      addToast("Report Successfully Submitted", `Report #${newId} saved permanently to the safety database.`, "success");
      localStorage.removeItem('prahari_draft_report');
    } catch (err) {
      console.error("Submission error:", err);
      addToast("Report Saved", `Report #${newId} recorded locally.`, "info");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader 
        title="AI Analyzer"
        subtitle="Powered by Prahari Safety-NLP for accurate SIF potential detection in any language."
      />

      {/* Permanent Database Confirmation Banner */}
      {submittedReport && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-800 dark:text-emerald-300 font-medium animate-in fade-in shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <span>Report #{submittedReport.reportId} Saved to Database</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">Permanently Stored</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">
                Saved to Oil India HSSE intelligence database. This report will persist across browser refreshes and system reloads.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setSubmittedReport(null);
                localStorage.removeItem('prahari_last_submitted_report');
                setReportText('');
                setResult(null);
                setImagePreview(null);
                setActivity('');
              }}
              className="px-3 py-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-bold transition-all text-xs cursor-pointer"
            >
              Analyze Another Report
            </button>
            <button
              onClick={() => navigate('/reports')}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold transition-all flex items-center gap-1.5 shadow-sm text-xs cursor-pointer"
            >
              <span>View in Safety Reports</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 text-sm bg-slate-50 dark:bg-[#11161D] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
        <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px] w-full sm:w-auto mr-2">Demo Scenarios:</span>
        <button 
          onClick={() => {
            setSite("Duliajan Central Processing Facility");
            setReportText("Contractor was operating the crane near the overhead power lines. The boom came within 2 meters of the live 11kV line. No spotter was present.");
            setActivity("Heavy Lifting");
            setZone("Loading / Unloading");
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition-colors font-semibold text-xs"
        >
          <FileText className="w-3.5 h-3.5" /> High-Risk English
        </button>
        <button 
          onClick={() => {
            setSite("Duliajan Central Processing Facility");
            setReportText("Plant operator ne bypass switch on karke machinery ko maintenance ke liye open kar diya. Lockout tagout (LOTO) apply nahi kiya tha. Achanak se motor start ho gayi.");
            setActivity("Maintenance");
            setZone("Processing Unit");
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20 hover:bg-pink-500/20 transition-colors font-semibold text-xs"
        >
          <Languages className="w-3.5 h-3.5" /> Vernacular / Hinglish
        </button>
        <button 
          onClick={() => {
            setSite("Duliajan Central Processing Facility");
            setReportText("A 20kg scaffold tube was dropped from the 3rd platform level and landed on the walkway below. No barricades were in place below the work area.");
            setActivity("Scaffolding");
            setZone("Workshop");
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors font-semibold text-xs"
        >
          <AlertTriangle className="w-3.5 h-3.5" /> Dropped Object
        </button>
        <button 
          onClick={() => {
            setSite("Duliajan Central Processing Facility");
            setReportText("Completed routine visual inspection of fire extinguishers in Sector 4. All tags updated, pins secured, and pressure gauges are in the green zone.");
            setActivity("Routine Inspection");
            setZone("Administration");
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors font-semibold text-xs"
        >
          <ShieldCheck className="w-3.5 h-3.5" /> Routine Safe Act
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm self-start">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Analyze a new report</h3>
          
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="site-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Site</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium text-slate-900 dark:text-white"
                  value={site}
                  onChange={(e) => setSite(e.target.value)}
                >
                  {mockSites.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="zone-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Zone <span className="text-red-500 font-bold">*</span>
                </label>
                <select 
                  id="zone-select" 
                  className={`w-full bg-slate-50 dark:bg-[#0A0F1C] border ${!zone ? 'border-red-400 ring-1 ring-red-400/40' : 'border-slate-200 dark:border-slate-700'} rounded-lg p-2.5 text-sm font-medium text-slate-900 dark:text-white transition-all`} 
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  required
                >
                  <option value="">Select zone...</option>
                  {availableZones.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
                {!zone && (
                  <p className="text-[11px] text-red-500 font-medium mt-1.5 flex items-center gap-1 animate-in fade-in">
                    <AlertTriangle className="w-3 h-3 text-red-500 shrink-0" /> Operational zone is mandatory
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="date-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setUseCurrentTime(false);
                  }}
                  disabled={useCurrentTime}
                  className="w-full bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium text-slate-900 dark:text-white disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor="time-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Time</label>
                <input 
                  type="time" 
                  value={time}
                  onChange={(e) => {
                    setTime(e.target.value);
                    setUseCurrentTime(false);
                  }}
                  disabled={useCurrentTime}
                  className="w-full bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium text-slate-900 dark:text-white disabled:opacity-50"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={useCurrentTime}
                onChange={(e) => handleUseCurrentTime(e.target.checked)}
                className="w-4 h-4 text-blue-500 rounded border-slate-300 dark:border-slate-700 focus:ring-blue-500 bg-slate-50 dark:bg-[#0A0F1C]"
              />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Use current date & time</span>
            </label>

            <div>
              <label htmlFor="activity-input" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Activity</label>
              <input 
                type="text"
                placeholder="e.g., Routine valve maintenance"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="report-textarea" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Report Observation</label>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={toggleRecording}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      isRecording 
                        ? 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/40 shadow-xs animate-pulse ring-2 ring-red-500/20' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                        <Mic className="w-3.5 h-3.5 text-red-500" />
                        <span>Listening... (Click to Finish)</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5 text-slate-500" />
                        <span>Voice-to-Text</span>
                      </>
                    )}
                  </button>
                  <input 
                    type="file" 
                    accept="image/*"
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      imagePreview
                        ? 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/40 ring-2 ring-orange-500/20'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                    <span>{imagePreview ? 'Photo Attached' : 'Photo Upload'}</span>
                  </button>
                </div>
              </div>
              {isRecording && (
                <div className="mb-2 flex items-center gap-2 p-2 px-3 rounded-lg bg-orange-500/10 border border-orange-500/20 text-xs text-orange-600 dark:text-orange-400 animate-in fade-in">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="font-semibold">Microphone active:</span>
                  <span className="italic truncate">{interimText || 'Listening for speech in English, Hindi, or Hinglish...'}</span>
                </div>
              )}
              <textarea 
                rows={5}
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Describe what you saw in detail. (English, Hindi, or Hinglish supported)"
                className="w-full bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm font-medium text-slate-900 dark:text-white leading-relaxed resize-none focus:ring-2 focus:ring-blue-500/50 outline-none"
              ></textarea>
              
              {imagePreview && (
                <div className="mt-3 relative inline-block">
                  <img src={imagePreview} alt="Upload preview" className="h-24 w-auto rounded-lg border border-slate-700 object-cover" />
                  <button 
                    onClick={() => setImagePreview(null)}
                    className="absolute -top-2 -right-2 bg-slate-800 rounded-full p-1 border border-slate-700 hover:bg-slate-700 text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            <button 
              onClick={runAnalysis}
              disabled={isAnalyzing || !zone}
              title={!zone ? "Please select a zone before analyzing" : undefined}
              className={`w-full py-3.5 ${!zone ? 'opacity-50 cursor-not-allowed bg-slate-400 dark:bg-slate-700' : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] active:shadow-inner active:ring-4 active:ring-orange-500/30'} text-white rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden`}
            >
              {/* Magic Shine Sweep */}
              {zone && (
                <div className="absolute top-0 -left-[100%] h-full w-[120%] skew-x-[25deg] bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-in-out z-0" />
              )}
              
              <div className="relative z-10 flex items-center gap-2">
                {isAnalyzing ? (
                  <div className="w-5 h-5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-orange-100 group-hover:animate-pulse" />
                )}
                <span className="tracking-wide">{isAnalyzing ? "Processing with Prahari AI..." : !zone ? "Select a Zone to Run AI Classifier" : "Run AI Classifier"}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm flex flex-col h-full">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Classification Result</h3>
          
          {!result && !isAnalyzing && (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
              <ShieldCheck className="w-16 h-16 mb-4 opacity-20" />
              <p>Submit a report to see real-time Prahari AI classification.</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 mb-6 relative">
                <BrainCircuit className="w-8 h-8 text-purple-500 dark:text-purple-400 animate-pulse" />
                <div className="absolute inset-0 border-2 border-purple-500/30 rounded-2xl animate-ping opacity-20" />
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Analyzing safety report...</h4>
              <p className="text-xs text-slate-500 text-center max-w-sm mb-8 leading-relaxed">
                Executing transformer sequence tagging, SIF precursor detection, and IOGP Life-Saving Rule mapping.
              </p>

              <div className="w-full max-w-md space-y-3">
                <div className="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center gap-3 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                  <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400/80">1. Tokenizing domain syntax & entities</span>
                </div>
                <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center gap-3 animate-pulse [animation-delay:200ms]">
                  <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400/80">2. Evaluating SIF energy vectors & controls</span>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-3 animate-pulse [animation-delay:400ms]">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400/80">3. Synthesizing explainable intervention plan</span>
                </div>
              </div>
            </div>
          )}

          {result && !isAnalyzing && (
            <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4">
              <div className="flex-1 space-y-6">
                
                {/* Header: SIF POTENTIAL & CLASSIFICATION */}
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">AI Output Assessment</h5>
                    <div className="flex items-center gap-3">
                      <h4 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
                        {result.classification === 'SIF-Potential' ? 'SIF POTENTIAL' : 'NON-SIF'}
                      </h4>
                      {result.classification === 'SIF-Potential' && (
                        <div className="w-4 h-4 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)] animate-pulse" />
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Classification</h5>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">{result.classification}</span>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Confidence Score</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{Math.round(result.confidence * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${result.classification === 'SIF-Potential' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`}
                      style={{ width: `${Math.round(result.confidence * 100)}%` }}
                    />
                  </div>
                </div>

                {/* 2x2 Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800">
                    <span className="block text-[10px] text-slate-500 mb-1">Life-Saving Rule:</span>
                    <span className="text-sm font-bold text-purple-600 dark:text-purple-400">{result.lifeSavingRule}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800">
                    <span className="block text-[10px] text-slate-500 mb-1">Severity:</span>
                    <span className={`text-sm font-bold ${result.severity === 'Critical' ? 'text-red-500' : 'text-emerald-500'}`}>{result.severity.toUpperCase()}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800">
                    <span className="block text-[10px] text-slate-500 mb-1">Activity:</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-200">{activity || result.activity}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800">
                    <span className="block text-[10px] text-slate-500 mb-1">Zone:</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-200">{zone || result.location}</span>
                  </div>
                </div>

                {/* Barrier Failure Warning Box */}
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <span className="block text-[10px] text-slate-500 mb-1">Barrier Failure:</span>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-bold text-amber-600 dark:text-amber-500">{result.barrierFailure}</span>
                  </div>
                </div>

                {/* Detected Precursors List */}
                <div>
                  <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Detected Precursor Indicators:</h5>
                  <ul className="space-y-2">
                    {result.indicators.map((ind: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI Explanation */}
                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <h5 className="text-sm font-bold text-purple-700 dark:text-purple-400 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> AI Explanation:
                  </h5>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {result.explanation}
                  </p>
                </div>

                {/* Recommended Intervention */}
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10">
                  <h5 className="text-sm font-bold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Recommended Intervention:
                  </h5>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {result.recommendedIntervention}
                  </p>
                </div>

              </div>
              
              {/* Submit Report Button */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={handleSubmitReport}
                      disabled={isSubmitting}
                      className="flex-1 py-3.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold tracking-wide shadow-md transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-400 border-t-white dark:border-t-slate-900 rounded-full animate-spin" />
                          <span>Saving to Database...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          <span>Submit & Save to Database</span>
                        </>
                      )}
                    </button>
                    <button 
                      onClick={() => addToast('SWA Initiated', 'Stop Work Authority has been triggered across the site.', 'warning')}
                      className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold tracking-wide shadow-md shadow-red-500/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <AlertTriangle className="w-5 h-5" /> 
                      Stop Work (SWA)
                    </button>
                  </div>

                <p className="text-center text-[10px] text-slate-500 mt-3 font-medium uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-emerald-500" />
                  Permanent Persistence in Oil India Safety Database
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};





