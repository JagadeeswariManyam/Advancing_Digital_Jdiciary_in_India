import { useState, useRef, useCallback } from 'react';
import {
  Upload, FileText, Download, Copy, Check, BookOpen, Scale,
  AlertCircle, Loader2, Trash2, ChevronDown, ChevronUp,
  Sparkles, ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { summarizeService, type SummarySection } from '../services/summarizeService';
import { exportSummaryAsPDF } from '../services/summarizeService';
import { extractFileText } from '../utils/pdfExtract';
import Recommendations, { type RecommendationData } from '../components/Recommendations';
import TiltCard from '../components/TiltCard';

interface UploadFile {
  file: File;
  progress: number;
  status: 'uploading' | 'processing' | 'done' | 'error';
}

export default function SummarizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadFile, setUploadFile] = useState<UploadFile | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState<SummarySection[] | null>(null);
  const [caseTitle, setCaseTitle] = useState('');
  const [court, setCourt] = useState('');
  const [date, setDate] = useState('');
  const [recommendations, setRecommendations] = useState<RecommendationData | null>(null);
  const [copied, setCopied] = useState(false);
  const [expandedSection, setExpandedSection] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  const simulateUpload = useCallback((f: File) => {
    setUploadFile({ file: f, progress: 0, status: 'uploading' });
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      if (progress >= 100) {
        clearInterval(interval);
        setUploadFile((prev) => (prev ? { ...prev, progress: 100, status: 'done' } : null));
      } else {
        setUploadFile((prev) => (prev ? { ...prev, progress } : null));
      }
    }, 150);
  }, []);

  const onFile = useCallback(async (f: File) => {
    setError('');
    if (f.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10 MB limit');
      return;
    }
    if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'].includes(f.type) &&
        !f.name.endsWith('.pdf') && !f.name.endsWith('.docx') && !f.name.endsWith('.txt')) {
      setError('Only PDF, DOCX, and TXT files are supported');
      return;
    }
    setFile(f);
    setSummary(null);
    setRecommendations(null);
    setExtractedText('');
    simulateUpload(f);
    try {
      const text = await extractFileText(f);
      setExtractedText(text);
    } catch {
      // Client-side preview extraction is optional; backend handles PDF/DOCX extraction via uploadAndSummarize
      setExtractedText('');
    }
  }, [simulateUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    dropRef.current?.classList.remove('border-gold-500/60', 'bg-gold-500/5', 'shadow-[0_0_30px_rgba(212,175,55,0.1)]');
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  }, [onFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    dropRef.current?.classList.add('border-gold-500/60', 'bg-gold-500/5', 'shadow-[0_0_30px_rgba(212,175,55,0.1)]');
  }, []);

  const handleDragLeave = useCallback(() => {
    dropRef.current?.classList.remove('border-gold-500/60', 'bg-gold-500/5', 'shadow-[0_0_30px_rgba(212,175,55,0.1)]');
  }, []);

  const processFile = async () => {
    if (!file) return;
    setUploadFile((prev) => (prev ? { ...prev, status: 'processing' } : null));
    setIsProcessing(true);
    setError('');

    try {
      const result = extractedText && extractedText.trim().length >= 50
        ? await summarizeService.summarizeDocument(extractedText)
        : await summarizeService.uploadAndSummarize(file);
      setSummary(result.summary.sections);
      setCaseTitle(result.summary.caseTitle || '');
      setCourt(result.summary.court || '');
      setDate(result.summary.date || '');
      setRecommendations(result.summary.recommendations || null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to summarize the document. Please try again.');
    } finally {
      setIsProcessing(false);
      setUploadFile((prev) => (prev ? { ...prev, status: 'done' } : null));
    }
  };

  const removeFile = () => {
    setFile(null);
    setSummary(null);
    setRecommendations(null);
    setUploadFile(null);
    setExtractedText('');
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const copySummary = () => {
    if (!summary) return;
    navigator.clipboard.writeText(summary.map((s) => `## ${s.heading}\n${s.content}`).join('\n\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exportSummary = () => {
    if (!summary) return;
    exportSummaryAsPDF(summary, caseTitle, court, date);
  };

  const fmtSize = (b: number) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(1)} MB`);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 pt-24 max-w-7xl mx-auto space-y-8 min-h-screen font-sans"
    >
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen size={13} /> Deep Document Intelligence
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            AI Judgment Summarizer
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Upload court judgments to extract key holdings, statutory grounds, ratio decidendi, and citations using Google Gemini AI.
          </p>
        </div>

        {/* Visual Process Flow Pill */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono p-2.5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <span className="text-gray-400">ORIGINAL DOCUMENT</span>
          <ArrowRight size={12} className="text-gold-400" />
          <span className="text-cyan-400 font-bold">AI ANALYSIS</span>
          <ArrowRight size={12} className="text-gold-400" />
          <span className="text-emerald-400 font-bold">STRUCTURED SUMMARY</span>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-start gap-3 text-xs sm:text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl p-4 shadow-lg backdrop-blur-md"
          >
            <AlertCircle size={18} className="flex-shrink-0 mt-0.5 text-red-400" />
            <span className="font-medium">{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Panel (Style C Legal Document Card) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col gap-6"
        >
          <TiltCard maxTilt={3} className="card-legal-doc p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden h-full flex flex-col border-amber-900/30">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif font-bold text-white flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400">
                  <Upload size={18} />
                </div>
                <span>Original Document</span>
              </h2>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Stage 1</span>
            </div>

            <div
              ref={dropRef}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`flex-1 border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 flex flex-col items-center justify-center min-h-[300px]
                ${file ? 'border-gold-500/40 bg-gold-500/5' : 'border-white/[0.08] hover:border-gold-500/30 hover:bg-white/[0.02]'}`}
            >
              {!file ? (
                <div className="flex flex-col items-center max-w-xs mx-auto">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center mb-5 shadow-xl relative group">
                    <div className="absolute inset-0 bg-gold-500/10 rounded-2xl blur-xl group-hover:bg-gold-500/20 transition-all" />
                    <Upload size={32} className="text-gold-400 relative z-10 group-hover:-translate-y-1 transition-transform" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">Drag & Drop Judgment File</h3>
                  <p className="text-xs text-gray-400 mb-5">Click to browse or drop certified orders</p>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-5 bg-white/[0.03] px-3.5 py-1.5 rounded-full border border-white/[0.06]">
                    Supports PDF, DOCX, TXT • Max 10 MB
                  </div>
                  <button
                    onClick={() => inputRef.current?.click()}
                    className="bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white rounded-xl py-2.5 px-6 font-semibold transition-all text-xs shadow-md"
                  >
                    Browse Local File
                  </button>
                  <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) onFile(f);
                    }}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="w-full space-y-5">
                  <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3 overflow-hidden text-left">
                      <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0 text-gold-400">
                        <FileText size={22} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-semibold text-white truncate max-w-[200px]" title={file.name}>{file.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5">{fmtSize(file.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={removeFile}
                      className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-red-500/20 hover:text-red-400 text-gray-400 flex items-center justify-center transition-colors flex-shrink-0"
                      title="Remove file"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {uploadFile && uploadFile.status !== 'done' && (
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className="text-gold-400">{uploadFile.status === 'uploading' ? 'Extracting File Buffer...' : 'Processing...'}</span>
                        <span className="text-gray-400">{uploadFile.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full transition-all duration-300" style={{ width: `${uploadFile.progress}%` }} />
                      </div>
                    </div>
                  )}

                  {extractedText && (
                    <div className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-center gap-2">
                      <Check size={14} /> {extractedText.length.toLocaleString()} characters extracted from text stream
                    </div>
                  )}

                  <div className="pt-2">
                    {!summary && !isProcessing && (
                      <button
                        onClick={processFile}
                        className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 disabled:opacity-40 text-graphite-950 font-bold rounded-xl py-3.5 flex items-center justify-center gap-2.5 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] text-xs uppercase tracking-wider"
                      >
                        <Sparkles size={16} /> Run Gemini AI Summarizer
                      </button>
                    )}
                    {isProcessing && (
                      <button disabled className="w-full bg-white/[0.05] border border-white/[0.1] text-gray-300 font-bold rounded-xl py-3.5 flex items-center justify-center gap-2.5 opacity-80 cursor-not-allowed text-xs">
                        <Loader2 size={16} className="animate-spin text-gold-400" /> Synthesizing Legal Reasoning...
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </TiltCard>

          {/* Metadata Card */}
          <AnimatePresence>
            {summary && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-glass-3d p-6 rounded-2xl shadow-xl relative overflow-hidden"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-4 flex items-center gap-2">
                  <Scale size={14} /> Document Metadata & Jurisdiction
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Case Caption</p>
                    <p className="text-gray-200 font-medium text-xs truncate" title={caseTitle}>{caseTitle || 'N/A'}</p>
                  </div>
                  <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Court</p>
                    <p className="text-gray-200 font-medium text-xs truncate" title={court}>{court || 'N/A'}</p>
                  </div>
                  <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Date</p>
                    <p className="text-gray-200 font-medium text-xs">{date || 'N/A'}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Summary Panel (Style H Holographic / Structured Summary) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card-glass-3d p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden h-full flex flex-col"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-xl font-serif font-bold text-white flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Sparkles size={18} />
              </div>
              <span>Structured Legal Summary</span>
            </h2>
            {summary && (
              <div className="flex items-center gap-2">
                <button
                  onClick={copySummary}
                  className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-gray-300 rounded-xl py-1.5 px-3 text-xs font-medium transition-all flex items-center gap-1.5"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  onClick={exportSummary}
                  className="bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 rounded-xl py-1.5 px-3 text-xs font-semibold transition-all flex items-center gap-1.5"
                >
                  <Download size={12} />
                  <span>PDF Export</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 rounded-2xl bg-white/[0.015] border border-white/[0.04] overflow-hidden flex flex-col relative min-h-[360px]">
            {isProcessing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black/50 backdrop-blur-md z-10"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-4 border-white/[0.05] rounded-full" />
                  <div className="w-20 h-20 border-4 border-gold-500 rounded-full border-t-transparent animate-spin absolute top-0 left-0" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Scale size={24} className="text-gold-400 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-2">Gemini Legal Analysis</h3>
                <p className="text-xs text-gray-400 max-w-xs leading-relaxed mb-6 font-light">
                  Parsing judicial text to isolate facts, issues, statutory grounds, and operative orders...
                </p>
                
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">
                  <span className="text-gold-400">EXTRACT</span> → <span>ISOLATE RATIO</span> → <span>SYNTHESIZE</span>
                </div>
              </motion.div>
            )}

            {!isProcessing && !summary && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-500">
                <FileText size={36} className="text-gray-600 mb-3 opacity-50" />
                <p className="text-xs font-medium max-w-xs leading-relaxed">
                  Upload a certified judgment or legal pleading and click "Run Gemini AI Summarizer" to view structured holdings.
                </p>
              </div>
            )}

            {summary && (
              <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {summary.map((s, idx) => (
                  <div key={idx} className="bg-white/[0.025] border border-white/[0.06] rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedSection(expandedSection === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-3.5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 flex items-center gap-2.5 text-left">
                        <Scale size={13} className="text-gold-500 shrink-0" />
                        <span>{s.heading}</span>
                      </h4>
                      <div className="text-gray-400">
                        {expandedSection === idx ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </div>
                    </button>
                    <AnimatePresence>
                      {(expandedSection === idx || expandedSection === null) && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-2 border-t border-white/[0.03] text-xs text-gray-300 leading-relaxed font-light">
                            {s.content}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recommendations */}
      <AnimatePresence>
        {recommendations && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
            <Recommendations data={recommendations} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Disclaimer */}
      {summary && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs">
          <AlertCircle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-amber-200/80 leading-relaxed font-light">
            <strong>Judicial Disclaimer:</strong> This automated summary is generated for legal research and case preparation purposes. It does not replace the full certified text of the judgment.
          </p>
        </div>
      )}
    </motion.div>
  );
}
