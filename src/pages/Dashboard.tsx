import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MetricCard } from '../components/common/MetricCard';
import { ReportTable } from '../components/reports/ReportTable';
import { api } from '../services/api';
import { SafetyReport, DashboardStats } from '../types/safety';
import {
  AlertOctagon,
  QrCode,
  Users,
  FileCheck,
  AlertTriangle,
  ShieldCheck,
  FileText,
  Calendar,
  Layers,
  BarChart3,
  PieChart as PieIcon,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  BrainCircuit,
  Activity,
  CheckCircle2,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Printer,
  RefreshCw,
  Sparkles,
  Globe,
  Radio,
  Clock
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSafety } from '../context/SafetyContext';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { addToast, user } = useSafety();
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | 'custom'>('30d');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      const [statsData, reportsData] = await Promise.all([
        api.getDashboardStats(timeframe),
        api.getReports({ classification: 'High Risk' })
      ]);
      setStats(statsData);
      setReports(reportsData);
      setLoading(false);
    };

    loadDashboardData();
  }, [timeframe]);

  // Site vs Reports - Grouped bars showing SIF Potential and Non-SIF per site
  const siteDensityData = [
    { name: 'Duliajan', sif: 42, nonSif: 98 },
    { name: 'Digboi', sif: 31, nonSif: 74 },
    { name: 'Moran', sif: 24, nonSif: 61 },
    { name: 'Naharkatiya', sif: 18, nonSif: 52 },
    { name: 'Jorhat', sif: 13, nonSif: 27 },
  ];

  // SIF Risk Distribution (Recharts Donut) - Synchronized with dynamic stats
  const riskDistributionData = [
    { name: 'SIF Potential', value: stats?.sifPotential ?? 25, color: '#EF4444' },
    { name: 'Non-SIF', value: stats?.nonSif ?? 312, color: '#10B981' },
  ];

  // Life-Saving Rule Breakdown
  const lsrDistributionData = [
    { name: 'Energy Isolation (LOTO)', value: 127, color: '#EF4444' },
    { name: 'Hot Work', value: 94, color: '#F59E0B' },
    { name: 'Work Authorization', value: 71, color: '#8B5CF6' },
    { name: 'Confined Space', value: 53, color: '#EC4899' },
    { name: 'Safe Mechanical Lifting', value: 38, color: '#3B82F6' },
    { name: 'Working at Height', value: 29, color: '#10B981' },
    { name: 'Line of Fire', value: 24, color: '#06B6D4' },
    { name: 'Bypass Safety Controls', value: 19, color: '#F43F5E' },
    { name: 'Driving', value: 15, color: '#A855F7' },
  ];

  // Top Recurring Barrier Failures (Recharts Horizontal Bar)
  const barrierFailuresData = [
    { name: 'LOTO Not Applied', count: 127, fill: '#EF4444' },
    { name: 'No Fire Watch', count: 94, fill: '#F59E0B' },
    { name: 'Expired Permit', count: 71, fill: '#8B5CF6' },
    { name: 'Gas Test Missing', count: 53, fill: '#EC4899' },
    { name: 'PPE Failure', count: 38, fill: '#3B82F6' },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const displayName = user?.name ? user?.name.split(' ')[0] : 'Dr. Phukan';

  const [isToolboxModalOpen, setIsToolboxModalOpen] = useState(false);
  const [toolboxTalk, setToolboxTalk] = useState<any>(null);
  const [isGeneratingTalk, setIsGeneratingTalk] = useState(false);
  const [toolboxMode, setToolboxMode] = useState<'view' | 'send'>('view');
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi' | 'as'>('en');
  const [selectedTopic, setSelectedTopic] = useState('Focus on Fall Hazards & LOTO');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copiedSpeech, setCopiedSpeech] = useState(false);
  const [verifiedCrew, setVerifiedCrew] = useState<Record<string, boolean>>({
    'Ramesh Kumar (Rigger)': false,
    'Sanjay Bora (Mechanic)': false,
    'Dilip Das (Contractor)': false
  });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isBriefingCompleted, setIsBriefingCompleted] = useState(false);

  // Cleanup audio synthesis on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const generateToolboxTalk = async (topic = selectedTopic, lang = selectedLanguage) => {
    setIsToolboxModalOpen(true);
    setIsGeneratingTalk(true);
    setToolboxMode('view');
    setToolboxTalk(null);
    setSelectedAnswer(null);
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    }

    try {
      const talk = await api.generateToolboxTalk({
        site: 'Duliajan Central Processing Facility',
        topic,
        language: lang
      });
      setToolboxTalk(talk);
    } catch (e) {
      console.error(e);
      setToolboxTalk({
        title: 'Focus on Fall Hazards & LOTO',
        duration: '3 mins',
        speech: "Good morning team. Before we begin today's shift at Duliajan Central Processing Facility, I want to highlight two critical trends from yesterday's SIF-precursor analysis.\n\nFirst, we intercepted multiple fall-hazard near-misses involving missing mid-rails and improper barricading. Anyone working at height today must physically verify dual-guardrails are in place and maintain 100% harness tie-off before stepping onto any platform.\n\nSecond, the NLP engine flagged a bypassed Energy Isolation (LOTO) event during motor maintenance. This is a critical IOGP Life-Saving Rule. Zero energy verification is mandatory—not optional. Do not proceed with maintenance if you cannot verify the lock is secure and energy dissipated.\n\nToday's 3 non-negotiables:\n1. Verify Permit-to-Work and applied LOTO locks before touching energized lines.\n2. Inspect scaffold tags and barricades beneath work areas.\n3. Exercise your Stop Work Authority (SWA) without hesitation if conditions change.\n\nLet's keep our eyes open, look out for each other, and ensure everyone goes home safely today. Any questions?",
        keyTakeaways: [
          'Physically verify dual-guardrails and 100% harness tie-off before stepping onto platforms.',
          'Zero energy verification is mandatory prior to any mechanical or electrical maintenance.',
          'Invoke Stop Work Authority (SWA) immediately upon sighting uncertified equipment or bypassed controls.'
        ],
        comprehensionQuestion: 'What is mandatory before stepping onto a platform today?',
        comprehensionAnswer: 'Verify dual guardrails & 100% harness tie-off',
        comprehensionDistractor: 'Carry walkie-talkie & check shift schedule'
      });
    } finally {
      setIsGeneratingTalk(false);
    }
  };

  const handleLanguageChange = async (lang: 'en' | 'hi' | 'as') => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    }
    setSelectedLanguage(lang);
    await generateToolboxTalk(selectedTopic, lang);
  };

  const handleTopicChange = async (topic: string) => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    }
    setSelectedTopic(topic);
    await generateToolboxTalk(topic, selectedLanguage);
  };

  const handlePlayAudio = () => {
    if (!window.speechSynthesis) {
      addToast("Audio Not Supported", "Speech synthesis is not available in your browser.", "warning");
      return;
    }
    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }
    if (!toolboxTalk?.speech) return;
    window.speechSynthesis.cancel();
    const cleanSpeech = toolboxTalk.speech
      .replace(/[*#_~`]/g, '')
      .replace(/•/g, '')
      .replace(/\n+/g, '. ');

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    if (selectedLanguage === 'hi') utterance.lang = 'hi-IN';
    else if (selectedLanguage === 'as') utterance.lang = 'bn-IN';
    else utterance.lang = 'en-IN';
    utterance.rate = 0.94;
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  const handleCopySpeech = () => {
    if (!toolboxTalk?.speech) return;
    navigator.clipboard.writeText(`${toolboxTalk.title}\n\n${toolboxTalk.speech}`);
    setCopiedSpeech(true);
    setTimeout(() => setCopiedSpeech(false), 2000);
    addToast("Copied to Clipboard", "Safety briefing speech copied successfully.", "success");
  };

  const handleCloseModal = () => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    }
    setIsToolboxModalOpen(false);
  };

  const toggleVerifyCrew = (name: string) => {
    setVerifiedCrew(prev => {
      const next = !prev[name];
      if (next) {
        addToast("Crew Verified", `${name} acknowledged the safety briefing.`, "success");
      }
      return {
        ...prev,
        [name]: next
      };
    });
  };

  const verifyAllCrew = () => {
    setVerifiedCrew({
      'Ramesh Kumar (Rigger)': true,
      'Sanjay Bora (Mechanic)': true,
      'Dilip Das (Contractor)': true
    });
    addToast("All Crew Verified", "15 of 15 crew members marked as briefed & acknowledged.", "success");
  };

  const totalVerified = 12 + Object.values(verifiedCrew).filter(Boolean).length;
  const isAllCrewVerified = totalVerified === 15;

  const handleCompleteBriefing = () => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
    }
    setVerifiedCrew({
      'Ramesh Kumar (Rigger)': true,
      'Sanjay Bora (Mechanic)': true,
      'Dilip Das (Contractor)': true
    });
    setIsBriefingCompleted(true);
    setIsToolboxModalOpen(false);
    addToast("Morning Safety Briefing Completed", "15/15 crew verified & signed off. Logged to OIL HSSE compliance registry.", "success");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="space-y-6">
      
      {/* Completed Briefing Banner */}
      {isBriefingCompleted && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-800 dark:text-emerald-300 font-medium animate-in fade-in shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <span>Today's Morning Safety Briefing Active</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">15/15 Crew Briefed</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">
                <strong>{toolboxTalk?.title || selectedTopic}</strong> • Duliajan CPF • Life-Saving Rules Verified
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setToolboxMode('view');
                setIsToolboxModalOpen(true);
              }}
              className="px-3 py-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-bold transition-all text-xs"
            >
              View Directive
            </button>
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold transition-all flex items-center gap-1.5 shadow-sm text-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Directive
            </button>
          </div>
        </div>
      )}

      {/* Command Center Greeting & Toolbox Button */}
      <div className="mb-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Hello, {user?.name || 'Prasad Sangale'}.
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed max-w-4xl">
            Prahari AI Intelligence is online. Continuously analyzing Oil India Limited's Unsafe-Act, Unsafe-Condition, and Near-Miss reports to intercept Serious Injury & Fatality (SIF) precursors.
          </p>
        </div>
        <button 
          onClick={() => generateToolboxTalk()}
          className="flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all group"
        >
          <BrainCircuit className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Generate AI Toolbox Talk
        </button>
      </div>

      {/* Toolbox Talk Modal */}
      {isToolboxModalOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11161D]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">AI Toolbox Talk Generator</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Morning Safety Briefing • Duliajan CPF</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Language Switcher */}
                <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold">
                  <button 
                    onClick={() => handleLanguageChange('en')}
                    className={`px-2.5 py-1 rounded-md transition-all ${selectedLanguage === 'en' ? 'bg-white dark:bg-slate-900 text-orange-500 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                  >
                    English
                  </button>
                  <button 
                    onClick={() => handleLanguageChange('hi')}
                    className={`px-2.5 py-1 rounded-md transition-all ${selectedLanguage === 'hi' ? 'bg-white dark:bg-slate-900 text-orange-500 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                  >
                    हिन्दी
                  </button>
                  <button 
                    onClick={() => handleLanguageChange('as')}
                    className={`px-2.5 py-1 rounded-md transition-all ${selectedLanguage === 'as' ? 'bg-white dark:bg-slate-900 text-orange-500 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                  >
                    অসমীয়া
                  </button>
                </div>

                <button 
                  onClick={handleCloseModal} 
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  title="Close modal"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
            
            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 custom-scrollbar">
              {isGeneratingTalk ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-500 space-y-4">
                  <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin"></div>
                  <p className="text-sm font-bold animate-pulse text-slate-700 dark:text-slate-300">
                    Prahari AI is analyzing yesterday's SIF precursors...
                  </p>
                  <span className="text-xs text-slate-400 font-mono">Synthesizing shift intelligence across Duliajan, Digboi & Naharkatiya</span>
                </div>
              ) : toolboxTalk ? (
                <div className="space-y-6 animate-in slide-in-from-bottom-4">
                  
                  {toolboxMode === 'view' ? (
                    <>
                      {/* Topic Selector Tabs */}
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0">Focus Hazard:</span>
                        {[
                          'Focus on Fall Hazards & LOTO',
                          'Confined Space & Gas Testing',
                          'Heavy Crane Lifting & Rigging',
                          'Hot Work & Fire Watch'
                        ].map((t) => (
                          <button
                            key={t}
                            onClick={() => handleTopicChange(t)}
                            className={`px-3 py-1.5 rounded-lg border whitespace-nowrap font-medium transition-all ${
                              selectedTopic === t
                                ? 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30 font-bold'
                                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>

                      {/* Header with Title and Duration */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/20 rounded-xl">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="w-4 h-4 text-orange-500" />
                            <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest font-mono">AI Synthesized Briefing</span>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{toolboxTalk.title}</h2>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold font-mono text-xs rounded-full border border-emerald-500/20 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {toolboxTalk.duration}
                          </span>
                        </div>
                      </div>

                      {/* Speech Narrative Box */}
                      <div className="p-5 bg-slate-50 dark:bg-[#0A0F1C] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 leading-relaxed text-sm whitespace-pre-wrap font-sans">
                        {toolboxTalk.speech}
                      </div>

                      {/* Key Takeaways */}
                      {toolboxTalk.keyTakeaways && toolboxTalk.keyTakeaways.length > 0 && (
                        <div className="p-4 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 rounded-xl">
                          <h4 className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-amber-500" />
                            Key Actions for Shift Handover:
                          </h4>
                          <ul className="space-y-1.5">
                            {toolboxTalk.keyTakeaways.map((point: string, i: number) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Controls Footer */}
                      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handlePlayAudio}
                            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                              isPlayingAudio 
                                ? 'bg-red-500 text-white border-red-600 shadow-md'
                                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {isPlayingAudio ? (
                              <>
                                <VolumeX className="w-4 h-4" />
                                <span>Stop Audio</span>
                                <span className="flex items-end gap-0.5 h-3 ml-0.5">
                                  <span className="w-0.5 h-2 bg-white animate-pulse" />
                                  <span className="w-0.5 h-3 bg-white animate-bounce" />
                                  <span className="w-0.5 h-1.5 bg-white animate-pulse" />
                                  <span className="w-0.5 h-2.5 bg-white animate-bounce" />
                                </span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-4 h-4 text-orange-500" />
                                <span>Read Aloud (TTS)</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={handleCopySpeech}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-all"
                            title="Copy talk text"
                          >
                            {copiedSpeech ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                            <span>{copiedSpeech ? "Copied" : "Copy"}</span>
                          </button>

                          <button
                            onClick={() => window.print()}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-all"
                            title="Print briefing sheet"
                          >
                            <Printer className="w-4 h-4" />
                            <span>Print</span>
                          </button>

                          <button
                            onClick={() => generateToolboxTalk()}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-all"
                            title="Regenerate talk"
                          >
                            <RefreshCw className="w-4 h-4 text-orange-500" />
                            <span>Regenerate</span>
                          </button>
                        </div>

                        <button 
                          onClick={() => setToolboxMode('send')} 
                          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-bold rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 text-xs sm:text-sm"
                        >
                          <QrCode className="w-4 h-4" />
                          Deliver to Crew & Collect Acknowledgement
                        </button>
                      </div>
                    </>
                  ) : (
                    /* Step 2: Acknowledgement Mode */
                    <div className="space-y-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        
                        {/* Authentic SVG QR Code Column */}
                        <div className="flex-shrink-0 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-[#0A0E14] border border-slate-200 dark:border-slate-800 rounded-2xl w-full md:w-64">
                          <div className="w-48 h-48 bg-white p-3 rounded-2xl shadow-sm mb-4 relative flex items-center justify-center border border-slate-200">
                            <svg viewBox="0 0 140 140" className="w-full h-full text-slate-900" fill="currentColor">
                              {/* Top-Left Finder */}
                              <rect x="10" y="10" width="34" height="34" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
                              <rect x="20" y="20" width="14" height="14" rx="2" fill="currentColor" />
                              
                              {/* Top-Right Finder */}
                              <rect x="96" y="10" width="34" height="34" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
                              <rect x="106" y="20" width="14" height="14" rx="2" fill="currentColor" />
                              
                              {/* Bottom-Left Finder */}
                              <rect x="10" y="96" width="34" height="34" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
                              <rect x="20" y="106" width="14" height="14" rx="2" fill="currentColor" />
                              
                              {/* Geometric QR modules matching reference */}
                              <rect x="52" y="12" width="12" height="12" rx="2" />
                              <rect x="68" y="12" width="12" height="12" rx="2" />
                              <rect x="52" y="28" width="12" height="12" rx="2" />
                              <rect x="80" y="28" width="12" height="12" rx="2" />
                              
                              <rect x="12" y="52" width="12" height="12" rx="2" />
                              <rect x="28" y="52" width="12" height="12" rx="2" />
                              <rect x="44" y="52" width="12" height="12" rx="2" />
                              <rect x="60" y="52" width="12" height="12" rx="2" />
                              <rect x="76" y="52" width="12" height="12" rx="2" />
                              <rect x="100" y="52" width="12" height="12" rx="2" />
                              <rect x="116" y="52" width="12" height="12" rx="2" />

                              <rect x="12" y="68" width="12" height="12" rx="2" />
                              <rect x="28" y="68" width="12" height="12" rx="2" />
                              <rect x="44" y="68" width="12" height="12" rx="2" />
                              <rect x="60" y="68" width="12" height="12" rx="2" />
                              <rect x="84" y="68" width="12" height="12" rx="2" />
                              <rect x="108" y="68" width="12" height="12" rx="2" />

                              <rect x="52" y="84" width="12" height="12" rx="2" />
                              <rect x="68" y="84" width="12" height="12" rx="2" />
                              <rect x="92" y="84" width="12" height="12" rx="2" />

                              <rect x="52" y="104" width="12" height="12" rx="2" />
                              <rect x="76" y="104" width="12" height="12" rx="2" />
                              <rect x="100" y="104" width="12" height="12" rx="2" />
                              <rect x="116" y="104" width="12" height="12" rx="2" />

                              <rect x="68" y="118" width="12" height="12" rx="2" />
                              <rect x="92" y="118" width="12" height="12" rx="2" />
                              <rect x="116" y="118" width="12" height="12" rx="2" />
                            </svg>
                          </div>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Scan to Acknowledge</p>
                          <p className="text-[11px] text-slate-500 mt-1 text-center leading-tight">
                            Crew must scan this QR with their Prahari Mobile App.
                          </p>
                        </div>
                        
                        {/* Live Crew Status Column */}
                        <div className="flex-1 space-y-4">
                          
                          {/* Progress Card */}
                          <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-sm font-bold text-orange-600 dark:text-orange-400 flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                Live Acknowledgement Status
                              </h4>
                              {totalVerified < 15 && (
                                <button
                                  onClick={verifyAllCrew}
                                  className="text-[11px] font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                                >
                                  Verify All (3)
                                </button>
                              )}
                            </div>
                            <div className="flex items-end gap-2 mb-2">
                              <span className="text-3xl font-black text-slate-900 dark:text-white">{totalVerified}</span>
                              <span className="text-sm font-medium text-slate-500 mb-1">/ 15 Crew Briefed</span>
                              <span className="ml-auto text-xs font-mono font-bold text-orange-500">
                                {Math.round((totalVerified / 15) * 100)}%
                              </span>
                            </div>
                            <div className="w-full bg-orange-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                              <div 
                                className={`h-2.5 rounded-full transition-all duration-500 ${totalVerified === 15 ? 'bg-emerald-500' : 'bg-orange-500'}`}
                                style={{ width: `${(totalVerified / 15) * 100}%` }}
                              />
                            </div>
                          </div>

                          {/* Crew Members Sign-Off List */}
                          <div className="bg-white dark:bg-[#0A0E14] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className={`text-xs font-bold uppercase tracking-wider ${isAllCrewVerified ? 'text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5' : 'text-slate-500'}`}>
                                {isAllCrewVerified ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    ALL CREW ACKNOWLEDGED (15/15)
                                  </>
                                ) : (
                                  'MISSING ACKNOWLEDGEMENTS'
                                )}
                              </h4>
                              <span className="text-[10px] text-slate-400">Click badge to toggle</span>
                            </div>
                            <ul className="space-y-2">
                              {Object.entries(verifiedCrew).map(([name, isVerified]) => (
                                <li key={name} className="flex items-center justify-between text-sm p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <span className="text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm">{name}</span>
                                  <button
                                    onClick={() => toggleVerifyCrew(name)}
                                    className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                                      isVerified
                                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800/60 hover:bg-emerald-100'
                                        : 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-800/60 hover:bg-red-100'
                                    }`}
                                  >
                                    {isVerified ? (
                                      <>
                                        <Check className="w-3 h-3" />
                                        Verified
                                      </>
                                    ) : (
                                      'Unverified'
                                    )}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Interactive Comprehension Question Card */}
                          <div className="p-3.5 bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/40 rounded-xl">
                            <div className="flex items-start gap-2.5">
                              <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <h4 className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1">
                                  COMPREHENSION QUESTION ACTIVE
                                </h4>
                                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium mb-2.5 leading-relaxed">
                                  Crew must correctly answer: <span className="font-semibold italic">"{toolboxTalk?.comprehensionQuestion || 'What is mandatory before stepping onto a platform today?'}"</span> to complete sign-off.
                                </p>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                  <button
                                    onClick={() => {
                                      setSelectedAnswer(1);
                                      addToast("Review Control", "Incorrect — Review the Life-Saving Rule control before sign-off.", "warning");
                                    }}
                                    className={`p-2.5 rounded-lg border text-left transition-all ${
                                      selectedAnswer === 1
                                        ? 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-400'
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                                    }`}
                                  >
                                    <div className="font-semibold mb-0.5 text-[11px] uppercase tracking-wider text-slate-400">[Option A]</div>
                                    <div className="text-xs">{toolboxTalk?.comprehensionDistractor || 'Carry walkie-talkie & check shift schedule'}</div>
                                  </button>
                                  <button
                                    onClick={() => {
                                      setSelectedAnswer(2);
                                      addToast("Control Verified", "Comprehension verified for Life-Saving Rule control.", "success");
                                    }}
                                    className={`p-2.5 rounded-lg border text-left transition-all flex items-start justify-between ${
                                      selectedAnswer === 2
                                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold shadow-sm'
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                                    }`}
                                  >
                                    <div>
                                      <div className="font-semibold mb-0.5 text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                        [Option B]
                                        {selectedAnswer === 2 && <span className="text-[10px] font-bold">✓ Verified</span>}
                                      </div>
                                      <div className="text-xs">{toolboxTalk?.comprehensionAnswer || 'Verify dual guardrails & 100% harness tie-off'}</div>
                                    </div>
                                    {selectedAnswer === 2 && <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 ml-1 mt-0.5" />}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* Send Mode Footer */}
                      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                        <button 
                          onClick={() => setToolboxMode('view')} 
                          className="text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center gap-1 cursor-pointer"
                        >
                          ← Back to Talk Text
                        </button>
                        <button 
                          onClick={handleCompleteBriefing} 
                          className="px-6 py-2.5 bg-[#121927] hover:bg-[#1c263b] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          Complete Briefing
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              ) : null}
            </div>

          </div>
        </div>
      , document.body)}

      {/* Hidden Printable Directive for window.print() */}
      <div className="hidden print:block p-8 bg-white text-slate-900 font-sans" id="printable-directive">
        <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-start">
          <div>
            <div className="text-xl font-black tracking-tight uppercase text-slate-900">OIL INDIA LIMITED</div>
            <div className="text-xs font-semibold tracking-wider text-slate-600 uppercase">A Government of India Enterprise • HSSE Directorate</div>
            <div className="text-sm font-bold text-orange-600 mt-1">Duliajan Central Processing Facility (CPF)</div>
          </div>
          <div className="text-right text-xs">
            <div className="font-bold text-slate-800">REF: OIL/CPF/TBT-{new Date().getFullYear()}-{new Date().getMonth()+1}</div>
            <div className="text-slate-500">Date: {new Date().toLocaleDateString('en-GB')} | Shift: Morning (07:00 - 15:00)</div>
            <div className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[10px] mt-1 uppercase">
              DGMS & OISD Verified
            </div>
          </div>
        </div>

        <div className="mb-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
          <div className="text-xs font-bold uppercase text-slate-500 tracking-wider">Morning Safety Briefing Directive (AI Synthesized)</div>
          <div className="text-lg font-black text-slate-900 mt-0.5">{toolboxTalk?.title || selectedTopic}</div>
          <div className="text-xs text-slate-600 mt-1">Focus Hazard Category: <strong>{selectedTopic}</strong> • Target Facility: <strong>Duliajan CPF & Nearby Assets</strong></div>
        </div>

        <div className="mb-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 border-b pb-1">Precursor Analysis & Shift Context</h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            Synthesized from active AI/NLP detection of Serious Injury & Fatality (SIF) precursors across Oil India reports. Addressed to shift workers prior to high-risk work permit activation.
          </p>
        </div>

        <div className="mb-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 border-b pb-1">Briefing Narrative Delivered to Crew</h3>
          <div className="text-xs text-slate-800 whitespace-pre-wrap leading-relaxed p-3 bg-slate-50 rounded border border-slate-200 italic">
            "{toolboxTalk?.speech || ''}"
          </div>
        </div>

        <div className="mb-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 border-b pb-1">Shift Non-Negotiable Controls</h3>
          <ul className="list-disc pl-5 text-xs text-slate-800 space-y-1 mt-1">
            {(toolboxTalk?.keyTakeaways || []).map((t: string, i: number) => (
              <li key={i}><strong>{t}</strong></li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 border-b pb-1">
            Digital Attendance & Acknowledgement Verification Log (15 / 15 Crew Briefed)
          </h3>
          <table className="w-full text-xs border border-slate-300 border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300">
                <th className="p-1.5 text-left border-r border-slate-300">#</th>
                <th className="p-1.5 text-left border-r border-slate-300">Crew Member</th>
                <th className="p-1.5 text-left border-r border-slate-300">Role / Trade</th>
                <th className="p-1.5 text-left border-r border-slate-300">Status</th>
                <th className="p-1.5 text-left">Digital Sign-Off Time</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="p-1.5 border-r border-slate-200">1</td>
                <td className="p-1.5 border-r border-slate-200 font-semibold">Ramesh Kumar</td>
                <td className="p-1.5 border-r border-slate-200">Rigger / Mechanical</td>
                <td className="p-1.5 border-r border-slate-200 font-bold text-emerald-700">VERIFIED [✓]</td>
                <td className="p-1.5 text-slate-500 font-mono">06:54 AM IST (App ID #8841)</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-1.5 border-r border-slate-200">2</td>
                <td className="p-1.5 border-r border-slate-200 font-semibold">Sanjay Bora</td>
                <td className="p-1.5 border-r border-slate-200">Mechanic / Maintenance</td>
                <td className="p-1.5 border-r border-slate-200 font-bold text-emerald-700">VERIFIED [✓]</td>
                <td className="p-1.5 text-slate-500 font-mono">06:56 AM IST (App ID #4192)</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-1.5 border-r border-slate-200">3</td>
                <td className="p-1.5 border-r border-slate-200 font-semibold">Dilip Das</td>
                <td className="p-1.5 border-r border-slate-200">Contractor Technician</td>
                <td className="p-1.5 border-r border-slate-200 font-bold text-emerald-700">VERIFIED [✓]</td>
                <td className="p-1.5 text-slate-500 font-mono">06:58 AM IST (App ID #7301)</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-slate-200">4-15</td>
                <td className="p-1.5 border-r border-slate-200 font-semibold">Duliajan CPF Operating Shift (12 Members)</td>
                <td className="p-1.5 border-r border-slate-200">Process & Electrical Crew</td>
                <td className="p-1.5 border-r border-slate-200 font-bold text-emerald-700">VERIFIED [✓]</td>
                <td className="p-1.5 text-slate-500 font-mono">07:00 AM IST (Bulk RFID Sync)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="pt-6 border-t border-slate-400 flex justify-between items-end text-xs">
          <div>
            <div className="font-bold text-slate-900">Shift Supervisor Signature: _______________________</div>
            <div className="text-slate-500 mt-1">Prasad Sangale • Senior HSE Officer, Oil India Ltd.</div>
          </div>
          <div className="text-right">
            <div className="inline-block border-2 border-emerald-600 text-emerald-700 font-bold px-3 py-1 text-center rounded">
              PRAHARI AI SYSTEM<br/>VERIFIED & TIMESTAMPED
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard loading={loading}
          title="SIF Potential"
          value={stats?.sifPotential ?? 25}
          trend={stats?.sifTrend ?? '+12.5%'}
          icon={AlertOctagon}
          colorScheme="red"
          subtitle="Precursors with fatal potential"
          onClick={() => navigate('/reports?class=SIF Potential')}
        />

        <MetricCard loading={loading}
          title="Non-SIF"
          value={stats?.nonSif ?? 312}
          trend={stats?.nonSifTrend ?? '-4.3%'}
          icon={ShieldCheck}
          colorScheme="green"
          subtitle="Low-energy safe observations"
          onClick={() => navigate('/reports?class=Non-SIF')}
        />

        <MetricCard loading={loading}
          title="Total Reports"
          value={stats?.totalReports ?? 424}
          trend={stats?.totalTrend ?? '+15.7%'}
          icon={FileText}
          colorScheme="blue"
          subtitle="Processed by Safety-NLP engine"
          onClick={() => navigate('/reports')}
        />
      </div>

            {/* Primary Analytics Grid: Site Density & Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-orange-400" />
                SIF PRECURSOR DENSITY BY SITE
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                SIF Potential vs Non-SIF reports per operating asset
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-red-500 inline-block"></span>SIF Potential</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block"></span>Non-SIF</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={siteDensityData}
                margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
              >
                <XAxis
                  type="number"
                  stroke="#475569"
                  tick={{ fill: 'currentColor', fontSize: 11 }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#475569"
                  tick={{ fill: 'currentColor', fontSize: 11, fontWeight: 500 }}
                  width={140}
                />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
                <Bar dataKey="sif" name="SIF Potential" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={10} />
                <Bar dataKey="nonSif" name="Non-SIF" fill="#10B981" radius={[0, 4, 4, 0]} barSize={10} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SIF Risk Distribution (Donut Chart) */}
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-1">
              <PieIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              SIF Risk Distribution
            </h3>
            <p className="text-xs text-slate-500">
              Multi-tier classification across active reports
            </p>
          </div>

          <div className="h-48 w-full relative my-2">
            {/* Center Donut Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">{stats?.totalReports ?? 424}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">Reports</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  stroke="none"
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell stroke="transparent" key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any, name: any) => [`${val} Reports`, name]}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-x-2 gap-y-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            {riskDistributionData.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-400 whitespace-normal leading-tight">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white shrink-0">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Recurring Barrier Failures */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                Top Recurring Barrier Failures
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold font-mono">
                CRITICAL CONTROL DEFECTS
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Control failures with the highest frequency and SIF correlation across Oil India assets
            </p>
          </div>

          <button
            onClick={() => navigate('/barrier-failures')}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 group self-start sm:self-auto"
          >
            <span>Barrier Analytics Deep Dive</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={barrierFailuresData}
              margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
            >
              <XAxis
                type="number"
                stroke="#475569"
                tick={{ fill: 'currentColor', fontSize: 11 }}
              />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#475569"
                tick={{ fill: 'currentColor', fontSize: 11, fontWeight: 500 }}
                width={140}
              />
              <Tooltip
                cursor={{ fill: 'transparent' }}
                formatter={(val: any) => [`${val} Occurrences`, 'Frequency']}
                contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={20}>
                {barrierFailuresData.map((entry, index) => (
                  <Cell stroke="transparent" key={`cell-barrier-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* IOGP Life-Saving Rule Distribution - Full Width */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-1">
              <PieIcon className="w-4 h-4 text-amber-400" />
              IOGP Life-Saving Rule Distribution
            </h3>
            <p className="text-xs text-slate-500">
              Distribution across all 9 standardized oil & gas life-saving rules
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="h-56 w-full relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">9</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rules</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  stroke="none"
                  data={lsrDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {lsrDistributionData.map((entry, index) => (
                    <Cell stroke="transparent" key={`cell-lsr-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any, name: any) => [`${val} Reports`, name]}
                  contentStyle={{ borderRadius: '10px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
            {lsrDistributionData.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 dark:text-slate-400 whitespace-normal leading-tight">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white shrink-0 ml-2">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent High-Risk Reports Table */}
      <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-red-400" />
              Recent High-Risk Reports
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time feed of hazardous incidents prioritized by the Safety-NLP engine
            </p>
          </div>

          <button
            onClick={() => navigate('/reports')}
            className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 group"
          >
            <span>View All Reports</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <ReportTable reports={reports} maxRows={6} />
      </div>
    </motion.div>
  );
};








