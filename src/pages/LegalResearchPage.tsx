import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Loader2, AlertCircle, Download, Copy, Check,
  FileText, Sparkles, Brain, Globe, Scale
} from 'lucide-react';
import { runLegalResearch, type LegalResearchResult } from '../services/legalResearchService';
import { useLanguage } from '../context/LanguageContext';
import { languageService } from '../services/languageService';
import Recommendations from '../components/Recommendations';
import { generateLegalPDF } from '../utils/pdfExport';
import TiltCard from '../components/TiltCard';

const sampleQueries = [
  'What laws apply to online financial fraud in India?',
  'What cases are similar to a disputed ancestral property partition?',
  'Explain the Right to Information Act, 2005 and its key provisions.',
  'What documents are required to file for mutual consent divorce?',
  'Explain the doctrine of basic structure in Indian constitutional law.',
  'What is the procedure for filing a Public Interest Litigation?',
];

export default function LegalResearchPage() {
  const { languages, currentLanguage, setCurrentLanguage } = useLanguage();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [report, setReport] = useState<LegalResearchResult | null>(null);
  const [copied, setCopied] = useState(false);

  const runResearch = async (q?: string) => {
    const question = (q || query).trim();
    if (!question) {
      setError('Please enter a research question.');
      return;
    }
    setError('');
    setLoading(true);
    setReport(null);
    if (q) setQuery(q);
    try {
      const result = await runLegalResearch(question, currentLanguage);
      setReport(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to generate research report.');
    } finally {
      setLoading(false);
    }
  };

  const copyReport = () => {
    if (!report) return;
    const text = `# Legal Research Report\n\n## Summary\n${report.summary}\n\n## Applicable Laws\n${(report.applicableLaws || []).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadReport = () => {
    if (!report) return;
    generateLegalPDF({
      title: 'Legal Research Report',
      subtitle: 'AI Legal Research — Powered by Gemini',
      meta: [
        { label: 'Question', value: query },
        { label: 'Language', value: languageService.getLabel(currentLanguage) },
        { label: 'Generated', value: new Date().toLocaleString() },
      ],
      sections: [
        { heading: 'Summary', body: report.summary || '' },
        ...(report.applicableLaws?.length ? [{ heading: 'Applicable Laws', body: report.applicableLaws.join('\n') }] : []),
        ...(report.statutoryProvisions?.length ? [{ heading: 'Statutory Provisions', body: report.statutoryProvisions.join('\n') }] : []),
      ],
      footer: report.disclaimer || 'AI-generated legal research for research purposes only. Not legal advice.',
    });
  };

  return (
    <div className="relative min-h-screen bg-graphite-950 overflow-hidden font-inter text-white/90">
      {/* Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-900/15 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[35%] h-[35%] rounded-full bg-gold-900/15 blur-[120px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-10 pt-24 lg:pt-24 max-w-5xl mx-auto space-y-8 min-h-screen">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center sm:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale size={13} className="text-cyan-400" /> Jurisprudential Intelligence
          </div>
          <h1 className="text-4xl md:text-5xl font-playfair font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white/70 flex items-center justify-center sm:justify-start gap-4">
            <Brain size={40} className="text-cyan-400" /> AI Legal Research
          </h1>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-2xl font-light">
            Ask Gemini AI to conduct detailed Indian legal research — applicable laws, similar cases, statutory provisions, and practical guidance.
          </p>
        </motion.div>

        {/* Query Input */}
        <TiltCard maxTilt={4}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-glass-3d p-6 md:p-8 shadow-2xl relative"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1 group">
                <div className="relative flex items-center">
                  <Search size={20} className="absolute left-5 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && runResearch()}
                    placeholder="e.g. What laws apply to online fraud? What cases are similar to a property dispute?"
                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-all shadow-inner text-sm md:text-base"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="relative min-w-[140px]">
                  <select 
                    value={currentLanguage} 
                    onChange={(e) => setCurrentLanguage(e.target.value)} 
                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-4 pr-10 text-sm text-gray-200 appearance-none cursor-pointer focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
                  >
                    {languages.map((l) => (<option key={l.code} value={l.code} className="bg-graphite-900">{l.label}</option>))}
                  </select>
                  <Globe size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <button 
                  onClick={() => runResearch()} 
                  disabled={loading || !query.trim()} 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-graphite-950 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all whitespace-nowrap cursor-pointer"
                >
                  {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                  {loading ? 'Researching...' : 'Research'}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-3 font-semibold">Sample research questions</p>
              <div className="flex flex-wrap gap-2.5">
                {sampleQueries.map((q) => (
                  <button
                    key={q}
                    onClick={() => runResearch(q)}
                    disabled={loading}
                    className="text-xs px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-gray-300 hover:bg-white/[0.07] hover:text-white hover:border-cyan-500/30 transition-all disabled:opacity-50 text-left font-light cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-start gap-3 mt-6 text-sm text-red-300 bg-red-950/30 border border-red-900/50 rounded-2xl p-4">
                    <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </TiltCard>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card-glass-3d rounded-3xl p-16 flex flex-col items-center justify-center relative overflow-hidden text-center"
            >
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <div className="absolute inset-2 border-2 border-gold-400/40 border-r-transparent rounded-full animate-spin-reverse" />
                <Brain size={24} className="absolute inset-0 m-auto text-cyan-400" />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-white mb-2">Gemini Jurisprudential Engine Active</h3>
              <p className="text-sm text-gray-400 font-light">Retrieving statutes, analyzing Supreme Court precedents, and drafting synthesis...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Report */}
        <AnimatePresence>
          {report && !loading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Summary */}
              <TiltCard maxTilt={4}>
                <div className="card-glass-3d rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden border-cyan-500/30">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                        <Check size={22} className="text-cyan-400" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-playfair font-semibold text-white">Research Brief Complete</h2>
                        <p className="text-xs text-gray-400 mt-1">AI-generated comprehensive statutory & jurisprudential analysis</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={copyReport} className="bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 px-4 rounded-xl text-sm font-semibold text-gray-200 flex items-center gap-2 transition-colors cursor-pointer">
                        {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy Text'}
                      </button>
                      <button onClick={downloadReport} className="bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.15)]">
                        <Download size={16} /> Download PDF
                      </button>
                    </div>
                  </div>

                  <div className="bg-black/35 border border-white/10 rounded-2xl p-6 relative z-10">
                    <p className="text-xs text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2 font-semibold">
                      <FileText size={15} /> Executive Summary
                    </p>
                    <p className="text-sm md:text-base text-gray-200 leading-relaxed font-light">{report.summary}</p>
                  </div>
                </div>
              </TiltCard>

              {/* Recommendations */}
              {report.recommendations && (
                <div className="card-glass-3d rounded-3xl p-6">
                   <Recommendations data={report.recommendations} onTopicClick={(t) => setQuery(t)} />
                </div>
              )}

              {/* Disclaimer */}
              {report.disclaimer && (
                <div className="flex items-start gap-3 p-5 rounded-2xl bg-amber-950/20 border border-amber-900/30">
                  <AlertCircle size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-200/80 leading-relaxed font-light">{report.disclaimer}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!report && !loading && !error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 rounded-3xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center mx-auto mb-6 shadow-2xl relative">
              <div className="absolute inset-0 bg-cyan-500/10 rounded-3xl blur-xl" />
              <Brain size={42} className="text-cyan-400 relative z-10" />
            </div>
            <h3 className="text-2xl font-playfair font-semibold text-white mb-2">Intelligent Legal Search</h3>
            <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed font-light">
              Ask "What laws apply?", "What cases are similar?", "Explain this Act.", or "What documents are required?" — Gemini will generate a detailed research report.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
