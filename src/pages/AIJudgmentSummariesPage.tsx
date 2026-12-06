import { useState } from 'react';
import {
  Brain, Search, Filter, ChevronDown, ChevronUp,
  Copy, Check, Sparkles, Scale, Calendar, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const summaries = [
  {
    id: 'AI-SUM-001',
    caseId: 'CIV/2023/445',
    title: 'Verma vs. Verma — Property Division',
    type: 'Civil',
    date: '2024-07-18',
    confidence: 92,
    keyPoints: [
      'Ancestral property under Hindu Succession Act 1956 must be divided equally among Class I heirs.',
      'The Will produced by the eldest son has procedural irregularities — lacks attestation by two witnesses.',
      'Prescription period of 12 years under Limitation Act has not lapsed.',
      'Interim injunction on property sale should be maintained till final judgment.',
    ],
    summary: 'This case involves a dispute over ancestral property inherited from the late Ramesh Verma. Based on established jurisprudence under the Hindu Succession Act and Supreme Court precedents including Prakash vs. Phulavati (2016), equal division among all four siblings is warranted. The Will presented by Suresh Verma lacks attestation as required under Section 63 of the Indian Succession Act, rendering it legally deficient.',
    recommendation: 'Award equal shares (25% each) to all four heirs. Declare the Will void ab initio. Partition the property by metes and bounds.',
    precedents: ['Prakash vs. Phulavati (2016)', 'Danamma vs. Amar (2018)', 'Vineeta Sharma vs. Rakesh Sharma (2020)'],
  },
  {
    id: 'AI-SUM-002',
    caseId: 'CRM/2023/789',
    title: 'State vs. Pandey — Bank Fraud',
    type: 'Criminal',
    date: '2024-07-15',
    confidence: 87,
    keyPoints: [
      'Prima facie evidence of forged cheques under Section 420 and 467 IPC established.',
      'Accused has prior conviction for similar offence in 2019.',
      'Digital forensic evidence from bank servers is admissible under Section 65B Evidence Act.',
      'Prosecution has established mens rea beyond reasonable doubt.',
    ],
    summary: 'This criminal case involves alleged bank fraud of ₹2.4 Crore committed through forged cheques and fraudulent NEFT transfers over 14 months. The prosecution has presented strong digital forensic evidence corroborated by bank statements and CCTV footage. The accused\'s counsel has argued procedural irregularities in evidence collection, which the court finds insufficient to exclude evidence under Section 65B Certificate.',
    recommendation: 'Conviction under Section 420, 467, and 471 IPC is justified. Sentencing should consider the prior criminal record and the magnitude of the financial crime.',
    precedents: ['Anvar P.V. vs. P.K. Basheer (2014)', 'Arjun Panditrao vs. Kailash Kushare (2020)', 'Sonu @ Amar vs. State of Haryana (2017)'],
  },
  {
    id: 'AI-SUM-003',
    caseId: 'WP/2024/102',
    title: 'Environmental Writ — Yamuna Pollution',
    type: 'Writ Petition',
    date: '2024-07-10',
    confidence: 95,
    keyPoints: [
      'Right to clean environment is a Fundamental Right under Article 21.',
      'Polluter Pays Principle firmly established in Indian constitutional jurisprudence.',
      'CPCB reports confirm effluent levels 40x above permissible limits.',
      'Three industries continued operations despite prior show-cause notices.',
    ],
    summary: 'This PIL seeks immediate closure of five industrial units discharging untreated effluents into River Yamuna. The CPCB report is unequivocal about the severity and direct link to respondent industries. The Supreme Court\'s Green Bench has consistently held that environmental protection cannot be compromised for commercial interests.',
    recommendation: 'Issue immediate closure notice to non-compliant units. Direct CPCB monitoring for 90 days. Impose environmental compensation per NGT guidelines.',
    precedents: ['M.C. Mehta vs. Union of India (1987)', 'Vellore Citizens Forum vs. UOI (1996)', 'Indian Council for Enviro Legal Action vs. UOI (1996)'],
  },
];

const types = ['All', 'Civil', 'Criminal', 'Writ Petition', 'Family', 'Labour'];

export default function AIJudgmentSummariesPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState<string | null>('AI-SUM-001');
  const [copied, setCopied] = useState('');

  const filtered = summaries.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.caseId.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filter === 'All' || s.type === filter);
  });

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-5xl mx-auto space-y-8 min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <Brain size={13} className="text-purple-400" /> Neural Legal Intelligence
        </div>
        <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white flex items-center gap-3">
          <Brain size={32} className="text-purple-400" /> AI Document Analysis
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          AI-generated case summaries and recommendations to assist judgment preparation
        </p>
      </motion.div>

      {/* Human Verification Notice */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="card-metallic-courtroom p-5 rounded-2xl border-amber-500/30 bg-amber-950/10 backdrop-blur-xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none" />
        <div className="flex items-start gap-3.5 relative z-10">
          <AlertTriangle size={22} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-amber-300 mb-1">Human Verification Required</h3>
            <p className="text-xs text-amber-200/80 leading-relaxed font-light">
              These summaries and legal analyses are generated by Gemini AI to assist judicial decision-making. 
              They are advisory only, may contain errors, and do not replace judicial discretion or thorough review of original case files.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Filter and Search */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-3 bg-white/[0.02] p-2.5 rounded-2xl border border-white/[0.06] backdrop-blur-xl shadow-lg"
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search analysis briefs by case ID or title..."
            className="w-full bg-black/30 border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.03] transition-all"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap px-2">
          <Filter size={14} className="text-gray-500 flex-shrink-0 mr-1" />
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === t
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                  : 'bg-white/[0.03] text-gray-400 border border-white/[0.05] hover:bg-white/[0.08] hover:text-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Summaries Accordion Stack */}
      <div className="space-y-5">
        {filtered.map((s, i) => (
          <motion.div 
            key={s.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <TiltCard maxTilt={expanded === s.id ? 0 : 5}>
              <div className="card-holographic-ai rounded-2xl overflow-hidden shadow-xl transition-all duration-300">
                <button
                  onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                  className={`w-full flex items-start justify-between gap-6 p-6 text-left transition-colors relative z-10 ${
                    expanded === s.id ? 'bg-white/[0.02]' : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-3">
                      <span className="text-xs font-mono font-bold text-gold-300 bg-gold-500/15 px-2.5 py-1 rounded-md border border-gold-500/30">
                        {s.caseId}
                      </span>
                      <span className="text-[10px] font-semibold text-gray-300 bg-white/[0.05] border border-white/[0.1] px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {s.type}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]">
                        <Sparkles size={11} className="text-emerald-400" />
                        <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">{s.confidence}% AI Confidence</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-playfair font-semibold text-gray-100 group-hover:text-gold-300 transition-colors">{s.title}</h3>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                      <Calendar size={13} className="text-gray-500" />
                      <span>
                        Analysis Generated:{' '}
                        <span className="text-gray-200 font-medium">
                          {new Date(s.date).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric',
                          })}
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform ${expanded === s.id ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.3)]' : 'bg-white/[0.05] text-gray-400 border border-white/[0.1]'}`}>
                    {expanded === s.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                <AnimatePresence>
                  {expanded === s.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/[0.08] overflow-hidden bg-black/40"
                    >
                      <div className="p-6 md:p-8 space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                          {/* Left Column */}
                          <div className="space-y-6">
                            <div>
                              <h4 className="text-xs font-bold text-gold-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(212,175,55,0.8)]" /> Key Legal Findings
                              </h4>
                              <ul className="space-y-3">
                                {s.keyPoints.map((point, i) => (
                                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.04]">
                                    <span className="w-6 h-6 rounded-lg bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-[10px] font-bold text-gold-300 flex-shrink-0 mt-0.5">
                                      {i + 1}
                                    </span>
                                    <span className="leading-relaxed font-light">{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Scale size={14} /> Cited Precedents
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {s.precedents.map((p, i) => (
                                  <span key={i} className="text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-300 font-medium">
                                    {p}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Right Column */}
                          <div className="space-y-6">
                            <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.06]">
                              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Brain size={14} /> Comprehensive Analysis
                              </h4>
                              <p className="text-sm text-gray-300 leading-relaxed font-serif">{s.summary}</p>
                            </div>

                            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/20 blur-2xl rounded-full -mr-12 -mt-12 pointer-events-none" />
                              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2 relative z-10">
                                <Sparkles size={14} /> Proposed Resolution
                              </h4>
                              <p className="text-sm text-gray-200 leading-relaxed font-medium relative z-10">{s.recommendation}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end pt-4 border-t border-white/[0.06]">
                          <button
                            onClick={() => copyText(`${s.title}\n\nAnalysis:\n${s.summary}\n\nRecommendation:\n${s.recommendation}`, s.id)}
                            className={`py-2 px-5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                              copied === s.id 
                                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                                : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.1]'
                            }`}
                          >
                            {copied === s.id ? <Check size={16} /> : <Copy size={16} />}
                            {copied === s.id ? 'Brief Copied' : 'Copy Full Brief'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TiltCard>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="card-glass-3d rounded-2xl text-center py-16"
          >
            <Brain size={48} className="text-white/20 mx-auto mb-4" />
            <p className="text-gray-300 font-medium">No document analyses found matching criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
