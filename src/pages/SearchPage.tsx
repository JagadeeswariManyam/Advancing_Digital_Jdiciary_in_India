import { useState, useEffect } from 'react';
import {
  Search, Filter, ChevronDown, Calendar, Building2, FileText, Clock,
  X, Gavel, Users, Scale, Loader2, FolderOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { searchCases, CaseResult } from '../services/caseService';
import TiltCard from '../components/TiltCard';

const courts = ['All Courts', 'Supreme Court of India', 'Delhi High Court', 'Bombay High Court', 'Madras High Court', 'Karnataka High Court', 'Calcutta High Court', 'Allahabad High Court', 'National Consumer Disputes Redressal Commission'];
const judges = ['All Judges', "Hon'ble CJI DY Chandrachud", "Hon'ble Justice Rajiv Shakdher", "Hon'ble Justice AS Gadkari", "Hon'ble Justice Krishna S. Dixit", "Hon'ble Justice S. Sounthararajan", "Hon'ble Justice BV Nagarathna", "Hon'ble Justice R.K. Agrawal"];
const statuses = ['All Status', 'Pending', 'Disposed', 'Reserved', 'Stayed'];
const caseCategories = ['All Categories', 'Constitutional Law', 'Civil Law', 'Criminal Law', 'Service Law', 'IPR', 'Environmental Law', 'Consumer Law', 'Cyber Law'];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [court, setCourt] = useState('All Courts');
  const [judgeFilter, setJudgeFilter] = useState('All Judges');
  const [partyName, setPartyName] = useState('');
  const [status, setStatus] = useState('All Status');
  const [category, setCategory] = useState('All Categories');
  const [results, setResults] = useState<CaseResult[]>([]);
  const [searched, setSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseResult | null>(null);
  const [showTimeline, setShowTimeline] = useState<string | null>(null);

  const doSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const data = await searchCases({ query, court, partyName, judge: judgeFilter, status: status !== 'All Status' ? status : undefined, category: category !== 'All Categories' ? category : undefined });
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setQuery(''); setCourt('All Courts'); setJudgeFilter('All Judges'); setPartyName(''); setStatus('All Status'); setCategory('All Categories');
    setResults([]); setSearched(false); setSelectedCase(null); setShowTimeline(null);
  };

  useEffect(() => {
    async function fetchInitial() {
      setLoading(true);
      try {
        const data = await searchCases({});
        setResults(data);
      } finally {
        setLoading(false);
      }
    }
    fetchInitial();
  }, []);

  const getTimeline = () => [
    { date: '15 Jan 2024', event: 'Case filed and digitized on E-Courts portal', status: 'completed' },
    { date: '01 Feb 2024', event: 'Notice issued to respondent via e-Summons', status: 'completed' },
    { date: '20 Feb 2024', event: 'Preliminary hearing & framing of pleadings', status: 'completed' },
    { date: '15 Mar 2024', event: 'Evidence stage & affidavit submission', status: 'completed' },
    { date: '22 Jun 2026', event: 'Next formal arguments scheduled before bench', status: 'pending' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 pt-24 max-w-6xl mx-auto space-y-8 min-h-screen font-sans"
    >
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Search size={13} /> Digital Case Repository
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Case Search & Intelligence
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Search across Indian E-Courts — Supreme Court, High Courts, and District Courts with real-time status
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-gray-400">
          <FolderOpen size={16} className="text-gold-400" />
          <span>National Judicial Data Grid Connected</span>
        </div>
      </div>

      {/* Search Input Box (Style A / Glass 3D) */}
      <TiltCard maxTilt={2} className="card-glass-3d p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        
        <div className="flex flex-col sm:flex-row gap-3 relative">
          <div className="relative flex-1 group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-400 transition-colors z-10" />
            <input 
              type="text" 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && doSearch()} 
              placeholder="Search by case number, title, party name, or legal proposition..." 
              className="w-full bg-white/[0.04] border border-white/[0.1] text-white rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all relative z-10 placeholder-gray-500 text-sm shadow-inner" 
            />
          </div>
          
          <button
            onClick={doSearch}
            disabled={loading}
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-graphite-950 font-bold rounded-xl px-7 py-3.5 flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] active:scale-95 text-sm"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
            <span>Search</span>
          </button>

          {searched && (
            <button
              onClick={clear}
              className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-gray-300 rounded-xl py-3.5 px-4 flex items-center justify-center transition-all text-sm"
              title="Reset Search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Advanced Filters Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-gold-400 mt-5 transition-colors group tracking-wider uppercase"
        >
          <Filter size={14} className="group-hover:rotate-12 transition-transform" />
          <span>Advanced Judicial Filters</span>
          <ChevronDown size={14} className={`transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} />
        </button>

        {/* Collapsible Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-white/[0.06] grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11px] text-gray-400 mb-1.5 block uppercase tracking-wider font-semibold">Court Jurisdiction</label>
                  <select value={court} onChange={(e) => setCourt(e.target.value)} className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-gold-500/50 appearance-none cursor-pointer">
                    {courts.map((c) => (<option key={c} value={c} className="bg-graphite-900">{c}</option>))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-gray-400 mb-1.5 block uppercase tracking-wider font-semibold">Hon'ble Judge</label>
                  <select value={judgeFilter} onChange={(e) => setJudgeFilter(e.target.value)} className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-gold-500/50 appearance-none cursor-pointer">
                    {judges.map((j) => (<option key={j} value={j} className="bg-graphite-900">{j}</option>))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-gray-400 mb-1.5 block uppercase tracking-wider font-semibold">Law Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-gold-500/50 appearance-none cursor-pointer">
                    {caseCategories.map((c) => (<option key={c} value={c} className="bg-graphite-900">{c}</option>))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-gray-400 mb-1.5 block uppercase tracking-wider font-semibold">Disposal Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-gold-500/50 appearance-none cursor-pointer">
                    {statuses.map((s) => (<option key={s} value={s} className="bg-graphite-900">{s}</option>))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[11px] text-gray-400 mb-1.5 block uppercase tracking-wider font-semibold">Party Name (Petitioner / Respondent)</label>
                  <div className="relative">
                    <Users size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input type="text" value={partyName} onChange={(e) => setPartyName(e.target.value)} placeholder="Filter by litigant name..." className="w-full bg-white/[0.04] border border-white/[0.1] text-white text-xs rounded-xl py-2.5 pl-10 pr-3 focus:outline-none focus:border-gold-500/50 placeholder-gray-600" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </TiltCard>

      {/* Results Header Count */}
      {searched && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between text-xs text-gray-400 px-1">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span>Showing <strong>{results.length}</strong> matching case record{results.length !== 1 ? 's' : ''}</span>
          </span>
          <span className="text-[10px] uppercase font-mono text-gray-500">Live Index</span>
        </motion.div>
      )}

      {/* Case File Cards (Style D Case File) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        {results.map((r) => (
          <motion.div variants={itemVariants} key={r.id}>
            <TiltCard maxTilt={3} className="card-case-file p-6 sm:p-7 rounded-3xl shadow-xl transition-all duration-300">
              {/* Folder Header Accents */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 border border-gold-500/20 rounded-full">
                    {r.category}
                  </span>
                  <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${
                    r.status === 'Disposed'
                      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                      : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                  }`}>
                    {r.status}
                  </span>
                </div>

                <span className="text-xs font-mono font-semibold text-gray-400 bg-white/[0.04] px-3 py-1 rounded-lg border border-white/[0.06]">
                  {r.caseNo}
                </span>
              </div>

              {/* Case Title & Litigants */}
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2 group-hover:text-gold-300 transition-colors">
                {r.title}
              </h3>
              
              <p className="text-xs sm:text-sm text-gray-300 mb-6 font-light">
                <span className="text-white font-medium">{r.petitioner}</span>
                <span className="text-gold-400/80 font-normal italic mx-2">versus</span>
                <span className="text-white font-medium">{r.respondent}</span>
              </p>

              {/* Case Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/[0.06]">
                {[
                  { icon: FileText, label: 'Docket No', value: r.caseNo },
                  { icon: Building2, label: 'Court', value: r.court },
                  { icon: Calendar, label: 'Next Hearing', value: r.nextHearing },
                  { icon: Gavel, label: 'Presiding Judge', value: r.judge },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-400">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center flex-shrink-0 text-gold-400">
                      <item.icon size={14} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-0.5">{item.label}</p>
                      <p className="text-gray-200 text-xs font-medium truncate max-w-[150px]">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary Toggle */}
              {r.caseSummary && (
                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <button
                    onClick={() => setSelectedCase(selectedCase?.id === r.id ? null : r)}
                    className="text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300 flex items-center gap-2 transition-colors"
                  >
                    <span>{selectedCase?.id === r.id ? 'Hide Abstract' : 'View Case Abstract'}</span>
                    <ChevronDown size={14} className={`transition-transform duration-300 ${selectedCase?.id === r.id ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {selectedCase?.id === r.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 p-4 rounded-2xl bg-black/50 border border-gold-500/20 text-xs text-gray-300 leading-relaxed font-light">
                          {r.caseSummary}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Timeline Toggle */}
              <div className="mt-3 pt-3 border-t border-white/[0.04]">
                <button
                  onClick={() => setShowTimeline(showTimeline === r.id ? null : r.id)}
                  className="text-xs font-semibold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 flex items-center gap-2 transition-colors"
                >
                  <Clock size={14} />
                  <span>{showTimeline === r.id ? 'Hide Case Timeline' : 'View Procedural Timeline'}</span>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${showTimeline === r.id ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {showTimeline === r.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 space-y-3 pt-2">
                        {getTimeline().map((t, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                            <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                              t.status === 'completed'
                                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                                : 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse'
                            }`} />
                            <div className="flex-1">
                              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold">{t.date}</span>
                              <p className="text-xs text-gray-200 mt-0.5">{t.event}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Zero State Notice */}
      {searched && results.length === 0 && (
        <div className="text-center py-16 card-glass-3d p-8 rounded-3xl">
          <Scale size={36} className="text-gray-500 mx-auto mb-3 opacity-60" />
          <h3 className="text-xl font-serif font-bold text-white mb-2">No matching cases found</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
            Try adjusting your search query, selecting "All Courts", or clearing active filters.
          </p>
        </div>
      )}
    </motion.div>
  );
}
