import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockReports } from '../data/mockReports';
import { reportStorage } from '../services/reportStorage';
import { UploadCloud, FileSpreadsheet, Download, AlertTriangle, ShieldCheck, CheckCircle2, X, FileText, Loader2, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { api } from '../services/api';
import { useSafety } from '../context/SafetyContext';
import { BulkUploadRecord } from '../types/safety';
import { Badge } from '../components/common/Badge';

type UploadStage = 'idle' | 'uploading' | 'complete';

export const BulkUpload: React.FC = () => {
  const { addToast, triggerRefresh } = useSafety();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [stage, setStage] = useState<UploadStage>('idle');
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState('');
  const [progress, setProgress] = useState(0);
  const [processedCount, setProcessedCount] = useState(0);
  const [results, setResults] = useState<{
    records: BulkUploadRecord[];
    total: number;
    sifCount: number;
    highRiskCount: number;
    nonSifCount: number;
  } | null>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file.name.endsWith('.csv') && !file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      addToast('Invalid File', 'Please upload a CSV or Excel file (.csv, .xlsx, .xls)', 'error');
      return;
    }

    setFileName(file.name);
    setStage('uploading');
    setProgress(0);
    setProcessedCount(0);

    try {
      const data = await api.uploadDataset(file, (prog, count) => {
        setProgress(prog);
        setProcessedCount(count);
      });
      setResults(data);
      setStage('complete');
      addToast('Batch Processing Complete', `${data.total} reports analyzed. ${data.sifCount} SIF precursors detected.`, 'success');
    } catch {
      addToast('Upload Failed', 'An error occurred during batch processing.', 'error');
      setStage('idle');
    }
  }, [addToast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDownloadTemplate = () => {
    const headers = 'report_id,date,site,zone,activity,observation_text\n';
    const sample1 = 'OIL-HSE-2026-0001,2026-03-08,Duliajan,Tank Farm - Unit 4,Working in Tight Space,"Worker entered crude storage tank T-402 without atmospheric gas testing"\n';
    const sample2 = 'OIL-HSE-2026-0002,2026-03-09,Bagjan,Rig-14,Lifting Operations,"Crane lifting ke time sling pe koi inspection tag nahi tha"\n';
    const sample3 = 'OIL-HSE-2026-0003,2026-03-10,Digboi,Refinery Block C,Hot Work,"Hot welding near condensate line without fire watch"\n';
    const csv = headers + sample1 + sample2 + sample3;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prahari_bulk_import_template.csv';
    a.click();
    URL.revokeObjectURL(url);
    addToast('Template Downloaded', 'Fill in your safety reports and upload the CSV.', 'info');
  };

  const handleReset = () => {
    setStage('idle');
    setFileName('');
    setProgress(0);
    setProcessedCount(0);
    setResults(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  
  const handleCommitToReports = async () => {
    if (!results || results.records.length === 0) return;
    
    // Transform BulkUploadRecords to SafetyReports and prepend to mockReports
    const newReports = results.records.map((r, index) => ({
      id: Math.random().toString(36).substr(2, 9),
      reportId: r.reportId || `OIL-BLK-${1000 + index}`,
      site: r.site || 'Unknown',
      location: 'General',
      activity: r.activity || 'Field Operation',
      classification: r.prediction as any,
      confidence: r.confidence,
      riskLevel: r.riskLevel as any,
      lifeSavingRule: r.lifeSavingRule as any,
      barrierFailure: r.barrierFailure || 'None',
      rawText: r.rawText || '',
      indicators: ['Bulk Imported', r.prediction === 'SIF-Potential' ? 'High Risk Pattern' : 'Standard Routine'],
      explanation: 'Bulk processed via Prahari batch NLP',
      recommendedIntervention: 'Ensure controls are followed per IOGP standards.',
      date: new Date().toISOString().split('T')[0],
      status: 'Open' as any,
      priority: r.prediction === 'SIF-Potential' ? 'P1 - Critical' : 'P4 - Low' as any
    }));

    await reportStorage.saveMultipleReports(newReports as any);
    triggerRefresh();
    
    addToast('Success', `${newReports.length} records pushed permanently to the safety database.`, 'success');
    navigate('/reports');
  };

  const handleTryDemo = async () => {
    try {
      const response = await fetch('/demo_safety_reports.csv');
      const blob = await response.blob();
      const file = new File([blob], 'demo_safety_reports.csv', { type: 'text/csv' });
      handleFile(file);
    } catch {
      addToast('Demo Load Failed', 'Could not load the demo file.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="CSV Bulk Import"
        subtitle="Upload historical safety reports in CSV format. Prahari AI will batch-process and classify each report for SIF precursor detection."
      >
        <button
          onClick={handleDownloadTemplate}
          className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-orange-500 hover:border-orange-500/50 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download CSV Template
        </button>
        <button
          onClick={handleTryDemo}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 rounded-xl text-sm font-bold text-white shadow-lg transition-all"
        >
          <UploadCloud className="w-4 h-4" />
          Try Demo File
        </button>
      </PageHeader>

      {/* Upload Zone */}
      {stage === 'idle' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative cursor-pointer border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
            dragOver
              ? 'border-orange-500 bg-orange-500/5 scale-[1.01]'
              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11161D] hover:border-orange-500/50 hover:bg-slate-50 dark:hover:bg-[#0D1117]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileInput}
            className="hidden"
          />
          <div className="flex flex-col items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
              dragOver ? 'bg-orange-500/20 text-orange-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
            }`}>
              <UploadCloud className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                {dragOver ? 'Drop your file here' : 'Drag & Drop your CSV file here'}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                or <span className="text-orange-500 font-semibold">click to browse</span> your files
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> .csv</span>
              <span className="flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> .xlsx</span>
              <span className="flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> .xls</span>
            </div>
          </div>
        </div>
      )}

      {/* Processing Progress */}
      {stage === 'uploading' && (
        <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl p-8 shadow-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Processing: {fileName}</h3>
              <p className="text-sm text-slate-500">Prahari NLP Safety Engine is classifying each report...</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 font-medium">Progress</span>
              <span className="font-bold font-mono text-orange-500">{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 font-mono">
              {processedCount.toLocaleString()} reports analyzed
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {stage === 'complete' && results && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-xl p-4 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total</span>
              </div>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">{results.total.toLocaleString()}</span>
              <p className="text-[10px] text-slate-500 mt-1">Reports Processed</p>
            </div>
            <div className="bg-white dark:bg-[#11161D] border border-red-200 dark:border-red-500/20 rounded-xl p-4 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-xs font-bold text-red-500 uppercase tracking-wider">SIF</span>
              </div>
              <span className="text-2xl font-black text-red-500 font-mono">{results.sifCount}</span>
              <p className="text-[10px] text-slate-500 mt-1">SIF Precursors Detected</p>
            </div>
            <div className="bg-white dark:bg-[#11161D] border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-4 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Non-SIF</span>
              </div>
              <span className="text-2xl font-black text-emerald-500 font-mono">{results.nonSifCount}</span>
              <p className="text-[10px] text-slate-500 mt-1">Low-Energy Safe Obs.</p>
            </div>
          </div>

          {/* Preview Table */}
          <div className="bg-white dark:bg-[#11161D] border border-slate-200 dark:border-dark-border rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-dark-border">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-orange-400" />
                  Batch Classification Preview
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showing {results.records.length} of {results.total.toLocaleString()} processed records
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCommitToReports}
                  className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-xs font-bold text-white shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Submit to Reports
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-dark-cardHover border border-slate-200 dark:border-dark-border text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                Upload Another File
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-[#0A0E14] text-left text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4">Report ID</th>
                    <th className="py-3 px-4">Site</th>
                    <th className="py-3 px-4">Activity</th>
                    <th className="py-3 px-4">Observation</th>
                    <th className="py-3 px-4">Classification</th>
                    <th className="py-3 px-4">Confidence</th>
                    <th className="py-3 px-4">Life-Saving Rule</th>
                    <th className="py-3 px-4">Barrier Failure</th>
                    <th className="py-3 px-4">Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-dark-border/50">
                  {results.records.map((rec) => (
                    <tr key={rec.reportId} className="hover:bg-slate-50 dark:hover:bg-dark-cardHover/50 transition-colors">
                      <td className="py-3 px-4 font-mono font-semibold text-orange-400 whitespace-nowrap">
                        {rec.reportId}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap">
                        {rec.site}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {rec.activity}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 max-w-xs truncate" title={rec.rawText}>
                        {rec.rawText}
                      </td>
                      <td className="py-3 px-4">
                        <Badge type="classification" value={rec.prediction} size="md" />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-12 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${rec.prediction === 'SIF-Potential' ? 'bg-red-500' : 'bg-emerald-500'}`}
                              style={{ width: `${Math.round(rec.confidence * 100)}%` }}
                            />
                          </div>
                          <span className="font-mono font-bold text-slate-900 dark:text-white">{Math.round(rec.confidence * 100)}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge type="lsr" value={rec.lifeSavingRule} size="sm" />
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {rec.barrierFailure}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          rec.riskLevel === 'Critical'
                            ? 'bg-red-500/10 text-red-500 border-red-500/20'
                            : rec.riskLevel === 'High'
                              ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                        }`}>
                          {rec.riskLevel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom info bar */}
            <div className="p-4 border-t border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-[#0A0E14] flex items-center justify-between">
              <p className="text-xs text-slate-500">
                <span className="font-bold text-slate-900 dark:text-white">{results.total.toLocaleString()}</span> records classified by Prahari Safety-NLP Engine
              </p>
              
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
