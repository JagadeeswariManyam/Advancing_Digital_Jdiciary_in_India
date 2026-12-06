import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FilePlus, Send, Bot, Scale, AlertCircle, Loader2, ChevronDown,
  Download, Check, FileText, BookOpen,
  Building2, ClipboardList, FileCheck, Clock, Globe, Copy,
  Shield, Coins, Route, Layers,
  ChevronRight
} from 'lucide-react';
import { caseFilingService, type CaseFilingResult } from '../services/caseFilingService';
import { useLanguage } from '../context/LanguageContext';
import { generateLegalPDF, downloadTextFile } from '../utils/pdfExport';
import TiltCard from '../components/TiltCard';

const categories = [
  'Consumer', 'Cyber Crime', 'Women Protection', 'Property', 'Family', 'Criminal',
  'Civil', 'Labour', 'Employment', 'RTI', 'Traffic', 'Senior Citizen',
  'Banking', 'Insurance', 'Education', 'Medical Negligence', 'Tenant Issues',
  'Environment',
];

export default function CaseFilingPage() {
  const { languages, currentLanguage, setCurrentLanguage } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Consumer');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<CaseFilingResult | null>(null);
  const [error, setError] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const steps = [
    { title: 'Describe', icon: FilePlus },
    { title: 'AI Analysis', icon: Bot },
    { title: 'Category', icon: ClipboardList },
    { title: 'Laws', icon: BookOpen },
    { title: 'Court', icon: Building2 },
    { title: 'Docs', icon: FileCheck },
    { title: 'Procedure', icon: Clock },
    { title: 'Draft', icon: FileText },
  ];

  const analyzeCase = async () => {
    if (!query.trim()) {
      setError('Please describe your legal problem');
      return;
    }
    setError('');
    setIsProcessing(true);
    setActiveStep(2);
    setResult(null);

    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev < 7 ? prev + 1 : prev));
    }, 800);

    try {
      const data = await caseFilingService.analyzeCase(query, category, currentLanguage);
      clearInterval(stepInterval);
      setActiveStep(8);
      setResult(data);
    } catch (err: unknown) {
      clearInterval(stepInterval);
      setError(err instanceof Error ? err.message : 'Unable to analyze your case at the moment. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadDraft = (title: string, body: string) => {
    downloadTextFile(`${title.replace(/\s+/g, '_')}.txt`, body);
  };

  const downloadDraftPDF = (title: string, body: string) => {
    generateLegalPDF({
      title,
      subtitle: 'AI Case Filing Assistant',
      meta: result ? [
        { label: 'Category', value: result.caseCategory || category },
        { label: 'Court', value: result.courtToApproach || 'N/A' },
        { label: 'Timeline', value: result.expectedTimeline || 'N/A' },
      ] : [],
      sections: [{ heading: title, body }],
      footer: result?.disclaimer || 'AI-generated draft for legal research only. Review with a qualified lawyer before filing.',
    });
  };

  const downloadFullReportPDF = () => {
    if (!result) return;
    generateLegalPDF({
      title: 'Case Filing Analysis',
      subtitle: 'AI Case Filing Assistant — Comprehensive Report',
      meta: [
        { label: 'Category', value: result.caseCategory || category },
        { label: 'Court', value: result.courtToApproach || 'N/A' },
        { label: 'Government Dept', value: result.governmentDepartment || 'N/A' },
        { label: 'Court Fees', value: result.courtFees || 'N/A' },
        { label: 'Timeline', value: result.expectedTimeline || 'N/A' },
      ],
      sections: [
        ...(result.applicableLaws?.length ? [{ heading: 'Applicable Laws', body: result.applicableLaws.join('\n') }] : []),
        ...(result.applicableActs?.length ? [{ heading: 'Applicable Acts', body: result.applicableActs.join('\n') }] : []),
        ...(result.applicableSections?.length ? [{ heading: 'Applicable Sections', body: result.applicableSections.join('\n') }] : []),
        ...(result.legalRights?.length ? [{ heading: 'Legal Rights', body: result.legalRights.join('\n') }] : []),
        ...(result.requiredDocuments?.length ? [{ heading: 'Required Documents', body: result.requiredDocuments.join('\n') }] : []),
        ...(result.evidenceRequired?.length ? [{ heading: 'Evidence Required', body: result.evidenceRequired.join('\n') }] : []),
        ...(result.filingProcedure?.length ? [{ heading: 'Filing Procedure', body: result.filingProcedure.map((s: string, i: number) => `${i + 1}. ${s}`).join('\n') }] : []),
        ...(result.alternativeRemedies?.length ? [{ heading: 'Alternative Remedies', body: result.alternativeRemedies.join('\n') }] : []),
        ...(result.mediationSuggestions ? [{ heading: 'Mediation Suggestions', body: result.mediationSuggestions }] : []),
        ...(result.checklistBeforeFiling?.length ? [{ heading: 'Checklist Before Filing', body: result.checklistBeforeFiling.map((c: string) => `[ ] ${c}`).join('\n') }] : []),
        ...(result.draftComplaint ? [{ heading: 'Draft Complaint', body: result.draftComplaint }] : []),
        ...(result.draftLegalNotice ? [{ heading: 'Draft Legal Notice', body: result.draftLegalNotice }] : []),
      ],
      footer: result.disclaimer || 'AI-generated legal information for research purposes only.',
    });
  };

  return (
    <div className="relative min-h-screen bg-graphite-950 overflow-hidden font-inter text-white/90">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-cyan-950/20 blur-[140px]" />
        <div className="absolute bottom-[0%] right-[0%] w-[40%] h-[40%] rounded-full bg-gold-950/15 blur-[120px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-10 pt-24 lg:pt-24 max-w-6xl mx-auto space-y-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center sm:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale size={13} className="text-cyan-400" /> Digital Filing Concierge
          </div>
          <h1 className="text-4xl md:text-5xl font-playfair font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white/70 flex items-center justify-center sm:justify-start gap-4">
            <FilePlus size={36} className="text-cyan-400" /> AI Case Filing
          </h1>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-2xl font-light">
            Describe your legal problem and get AI-powered case analysis, applicable laws, court suggestions, and auto-generated draft documents.
          </p>
        </motion.div>

        {/* Dynamic Stepper */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card-glass-3d p-4 overflow-hidden relative shadow-lg"
        >
          <div className="flex items-center justify-between overflow-x-auto gap-2 scrollbar-hide relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx < activeStep;
              const isCurrent = idx === activeStep - 1;
              return (
                <div key={step.title} className="flex items-center gap-2 flex-shrink-0">
                  <div className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.2)]' 
                      : isCurrent 
                      ? 'bg-gold-500/20 border border-gold-500/40 text-gold-300 shadow-[0_0_12px_rgba(212,175,55,0.2)]' 
                      : 'bg-white/[0.02] border border-white/[0.04] text-gray-500'
                  }`}>
                    <Icon size={14} className={isActive ? 'text-cyan-400' : isCurrent ? 'text-gold-400' : 'text-gray-500'} />
                    <span className="text-xs font-semibold tracking-wide">{step.title}</span>
                  </div>
                  {idx < steps.length - 1 && (
                    <ChevronRight size={13} className="text-white/10" />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Input Section */}
        <TiltCard maxTilt={4}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="card-glass-3d p-6 md:p-8 shadow-2xl relative"
          >
            <div className="grid sm:grid-cols-12 gap-6 mb-6 relative z-10">
              <div className="sm:col-span-4">
                <label className="text-xs text-gray-400 mb-2 block font-semibold uppercase tracking-wider">Case Category</label>
                <div className="relative">
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)} 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-white appearance-none cursor-pointer focus:outline-none focus:border-cyan-500/50 transition-all"
                  >
                    {categories.map((c) => (<option key={c} value={c} className="bg-graphite-900">{c}</option>))}
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                </div>
              </div>
              <div className="sm:col-span-4">
                <label className="text-xs text-gray-400 mb-2 block font-semibold uppercase tracking-wider">Language</label>
                <div className="relative">
                  <select 
                    value={currentLanguage} 
                    onChange={(e) => setCurrentLanguage(e.target.value)} 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-white appearance-none cursor-pointer focus:outline-none focus:border-cyan-500/50 transition-all"
                  >
                    {languages.map((l) => (<option key={l.code} value={l.code} className="bg-graphite-900">{l.label}</option>))}
                  </select>
                  <Globe size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                </div>
              </div>
              <div className="sm:col-span-4 flex items-end">
                <button
                  onClick={analyzeCase}
                  disabled={isProcessing || !query.trim()}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-graphite-950 py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
                >
                  {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {isProcessing ? 'Analyzing...' : 'Analyze Case'}
                </button>
              </div>
            </div>

            <div className="relative z-10">
              <label className="text-xs text-gray-400 mb-2 block font-semibold uppercase tracking-wider">Describe your legal problem</label>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Example: My employer has not paid my salary for four months despite multiple reminders. What should I do?"
                rows={5}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-all resize-none shadow-inner"
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <div className="flex items-start gap-3 mt-4 text-sm text-red-300 bg-red-950/30 border border-red-900/50 rounded-xl p-4">
                    <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </TiltCard>

        {/* Loading Indicator */}
        <AnimatePresence>
          {isProcessing && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="card-glass-3d p-16 flex flex-col items-center justify-center relative overflow-hidden text-center"
            >
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <div className="absolute inset-2 border-2 border-gold-400/40 border-b-transparent rounded-full animate-spin-reverse" />
                <Bot size={24} className="absolute inset-0 m-auto text-cyan-400" />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-white mb-2">Gemini AI Legal Engine Active</h3>
              <p className="text-sm text-gray-400 mb-6 font-light">Synthesizing facts, identifying statutes, and constructing procedural filings...</p>
              
              <div className="flex items-center gap-3 text-xs flex-wrap justify-center font-medium">
                {steps.slice(2).map((s, i) => (
                  <span key={i} className={`px-3 py-1.5 rounded-lg transition-colors ${activeStep > i + 2 ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : activeStep === i + 2 ? 'bg-white/10 text-white' : 'bg-black/20 text-gray-600 border border-white/5'}`}>
                    {s.title}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {result && !isProcessing && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-10">
              
              {/* Top Analysis Card */}
              <TiltCard maxTilt={4}>
                <div className="card-glass-3d p-6 md:p-8 shadow-2xl relative overflow-hidden border-cyan-500/30">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                        <Check size={22} className="text-cyan-400" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-playfair font-semibold text-white">Case Analysis Complete</h2>
                        <p className="text-xs text-gray-400 mt-1">Review the synthesized intelligence and court requirements below</p>
                      </div>
                    </div>
                    <button onClick={downloadFullReportPDF} className="bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                      <Download size={16} /> Full Report (PDF)
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                    {[
                      { label: 'Category', icon: ClipboardList, value: result.caseCategory || category },
                      { label: 'Suggested Court', icon: Building2, value: result.courtToApproach || 'N/A' },
                      { label: 'Estimated Fees', icon: Coins, value: result.courtFees || 'N/A' },
                      { label: 'Timeline', icon: Clock, value: result.expectedTimeline || 'N/A' }
                    ].map((stat, i) => (
                      <div key={i} className="bg-black/30 border border-white/5 rounded-2xl p-4">
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-1.5 mb-2 font-semibold">
                          <stat.icon size={13} className="text-cyan-400" /> {stat.label}
                        </p>
                        <p className="text-sm font-semibold text-gray-100">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Laws & Rights */}
                <div className="space-y-8">
                  {(result.applicableLaws?.length || result.applicableActs?.length) && (
                    <div className="card-glass-3d p-6 md:p-8 rounded-3xl">
                      <h2 className="text-lg font-playfair font-semibold text-white mb-5 flex items-center gap-3">
                        <BookOpen size={20} className="text-cyan-400" /> Applicable Laws & Acts
                      </h2>
                      <div className="space-y-3">
                        {(result.applicableLaws || []).map((law: string, i: number) => (
                          <div key={`law-${i}`} className="flex items-start gap-3 p-3.5 rounded-xl bg-black/25 border border-white/5 text-sm text-gray-300">
                            <span className="w-5 h-5 rounded-md bg-cyan-500/15 text-cyan-300 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                            <span className="font-light">{law}</span>
                          </div>
                        ))}
                        {(result.applicableActs || []).map((act: string, i: number) => (
                          <div key={`act-${i}`} className="flex items-start gap-3 p-3.5 rounded-xl bg-black/25 border border-white/5 text-sm text-gray-300">
                            <span className="w-5 h-5 rounded-md bg-gold-500/15 text-gold-300 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5"><Layers size={10} /></span>
                            <span className="font-light">{act}</span>
                          </div>
                        ))}
                      </div>
                      {result.applicableSections?.length > 0 && (
                        <div className="mt-5 pt-5 border-t border-white/5">
                          <p className="text-xs text-gray-400 uppercase tracking-widest mb-3 font-semibold">Key Sections</p>
                          <div className="flex flex-wrap gap-2">
                            {result.applicableSections.map((s: string, i: number) => (
                              <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 text-[11px] text-gray-300 border border-white/10 font-mono">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {result.legalRights?.length > 0 && (
                    <div className="card-glass-3d p-6 md:p-8 rounded-3xl">
                      <h2 className="text-lg font-playfair font-semibold text-white mb-5 flex items-center gap-3">
                        <Shield size={20} className="text-emerald-400" /> Your Legal Rights
                      </h2>
                      <div className="space-y-3">
                        {result.legalRights.map((r: string, i: number) => (
                          <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-black/25 border border-white/5 text-sm text-gray-300">
                            <Check size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span className="font-light">{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Procedure & Docs */}
                <div className="space-y-8">
                  {result.filingProcedure?.length > 0 && (
                    <div className="card-glass-3d p-6 md:p-8 rounded-3xl">
                      <h2 className="text-lg font-playfair font-semibold text-white mb-5 flex items-center gap-3">
                        <Route size={20} className="text-gold-400" /> Step-by-Step Procedure
                      </h2>
                      <div className="space-y-4">
                        {result.filingProcedure.map((step: string, i: number) => (
                          <div key={i} className="flex items-start gap-4">
                            <div className="w-8 h-8 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-inner">
                              {i + 1}
                            </div>
                            <p className="text-sm text-gray-300 leading-relaxed pt-1 font-light">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {(result.requiredDocuments?.length > 0 || result.evidenceRequired?.length > 0) && (
                    <div className="card-glass-3d p-6 md:p-8 rounded-3xl">
                      <h2 className="text-lg font-playfair font-semibold text-white mb-5 flex items-center gap-3">
                        <FileCheck size={20} className="text-cyan-400" /> Documents & Evidentiary Record
                      </h2>
                      
                      {result.requiredDocuments?.length > 0 && (
                        <div className="mb-6">
                          <p className="text-xs text-gray-400 uppercase tracking-widest mb-3 font-semibold">Required Docs</p>
                          <ul className="space-y-2">
                            {result.requiredDocuments.map((doc: string, i: number) => (
                              <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-light">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> {doc}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {result.evidenceRequired?.length > 0 && (
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-widest mb-3 font-semibold">Key Evidence</p>
                          <ul className="space-y-2">
                            {result.evidenceRequired.map((ev: string, i: number) => (
                              <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-light">
                                <div className="w-1.5 h-1.5 rounded-full bg-gold-400" /> {ev}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Drafts */}
              {(result.draftComplaint || result.draftLegalNotice) && (
                <div className="card-glass-3d p-6 md:p-8 rounded-3xl shadow-2xl">
                  <h2 className="text-2xl font-playfair font-semibold text-white mb-6 flex items-center gap-3">
                    <FileText size={24} className="text-cyan-400" /> Generated Draft Filings
                  </h2>
                  <div className="space-y-6">
                    {result.draftComplaint && (
                      <DraftBlock title="Draft Complaint" body={result.draftComplaint} id="complaint" copied={copied} onCopy={copyText} onDownload={downloadDraft} onDownloadPDF={downloadDraftPDF} />
                    )}
                    {result.draftLegalNotice && (
                      <DraftBlock title="Draft Legal Notice" body={result.draftLegalNotice} id="notice" copied={copied} onCopy={copyText} onDownload={downloadDraft} onDownloadPDF={downloadDraftPDF} />
                    )}
                  </div>
                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DraftBlock({ title, body, id, copied, onCopy, onDownload, onDownloadPDF }: { title: string; body: string; id: string; copied: string | null; onCopy: (t: string, id: string) => void; onDownload: (t: string, b: string) => void; onDownloadPDF: (t: string, b: string) => void; }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="card-legal-doc rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between p-4 bg-white/[0.02] border-b border-white/5 flex-wrap gap-4">
        <h3 className="text-sm font-semibold text-gray-100 flex items-center gap-2">
          <FileText size={16} className="text-gold-400" /> {title}
        </h3>
        <div className="flex items-center gap-2">
          <button onClick={() => setExpanded(!expanded)} className="bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg text-xs text-gray-300 transition-colors">
            {expanded ? 'Collapse' : 'Expand'}
          </button>
          <button onClick={() => onCopy(body, id)} className="bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg text-xs text-gray-300 flex items-center gap-1.5 transition-colors">
            {copied === id ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />} Copy
          </button>
          <button onClick={() => onDownload(title, body)} className="bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg text-xs text-gray-300 flex items-center gap-1.5 transition-colors">
            <Download size={12} /> TXT
          </button>
          <button onClick={() => onDownloadPDF(title, body)} className="bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors">
            <Download size={12} /> PDF
          </button>
        </div>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="p-6 max-h-[500px] overflow-y-auto">
              <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-loose font-light">{body}</pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
