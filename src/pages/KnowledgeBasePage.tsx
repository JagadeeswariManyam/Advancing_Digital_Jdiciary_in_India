import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Search, Scale, ChevronRight, Tag, X, Loader2,
  ChevronDown, Sparkles, Bot, AlertCircle, Download, Copy, Check,
  Cpu, Layers, ChevronLeft, Landmark,
  Gavel, FileText, HelpCircle, Network
} from 'lucide-react';
import { knowledgeService } from '../services/knowledgeService';
import { useLanguage } from '../context/LanguageContext';
import MarkdownRenderer from '../components/MarkdownRenderer';
import Recommendations, { type RecommendationData } from '../components/Recommendations';
import { generateLegalPDF } from '../utils/pdfExport';
import TiltCard from '../components/TiltCard';

interface KnowledgeItem {
  id: string;
  category: string;
  title: string;
  content: string;
  tags: string[];
}

const PAGE_SIZE = 12;

// The canonical categories requested by user prompt Section 20
const networkCategories = [
  { name: 'Constitution', icon: Landmark, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  { name: 'Acts', icon: Scale, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  { name: 'Judgments', icon: Gavel, color: 'text-gold-400', bg: 'bg-gold-500/10', border: 'border-gold-500/30' },
  { name: 'Case Law', icon: BookOpen, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
  { name: 'Legal Documents', icon: FileText, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
  { name: 'Templates', icon: Layers, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  { name: 'FAQs', icon: HelpCircle, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/30' },
];

export default function KnowledgeBasePage() {
  const { currentLanguage } = useLanguage();
  const [items, setItems] = useState<KnowledgeItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<KnowledgeItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiCitations, setAiCitations] = useState<string[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<RecommendationData | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);

  const fetchItems = useCallback(async (searchQuery: string, category: string, pageNum: number) => {
    setLoading(true);
    try {
      const params: { q?: string; category?: string; limit?: number; skip?: number } = {
        limit: PAGE_SIZE,
        skip: pageNum * PAGE_SIZE
      };
      if (searchQuery) params.q = searchQuery;
      if (category && category !== 'All') params.category = category;
      const { items: data, total: count } = await knowledgeService.search('', params);
      if (data && data.length > 0) {
        setItems(
          data.map((d) => ({
            id: d._id,
            category: d.category,
            title: d.title,
            content: d.content,
            tags: d.tags || [],
          }))
        );
        setTotal(count);
      } else {
        setItems([]);
        setTotal(count || 0);
      }
    } catch {
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const { categories: cats } = await knowledgeService.getCategories();
        setCategories(['All', ...cats]);
      } catch {
        // Keep default 'All'
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      fetchItems(search, activeCategory, 0);
      setPage(0);
    }, 300);
    return () => clearTimeout(debounceTimer);
  }, [search, activeCategory, fetchItems]);

  const filtered = items;
  const topCategories = categories.slice(0, 8);
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const runAiSearch = async () => {
    if (!search.trim()) return;
    setAiLoading(true);
    setAiError('');
    setAiAnswer(null);
    setAiCitations([]);
    setAiRecommendations(null);
    try {
      const result = await knowledgeService.askAI(search, currentLanguage);
      setAiAnswer(result.answer);
      setAiCitations(result.citations || []);
      setAiRecommendations(result.recommendations || null);
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : 'Failed to get AI answer.');
    } finally {
      setAiLoading(false);
    }
  };

  const copyAnswer = () => {
    if (!aiAnswer) return;
    navigator.clipboard.writeText(aiAnswer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadAnswer = () => {
    if (!aiAnswer) return;
    generateLegalPDF({
      title: 'Legal Knowledge Answer',
      subtitle: 'AI Legal Knowledge Search',
      meta: [{ label: 'Question', value: search }],
      sections: [
        { heading: 'Answer', body: aiAnswer },
        ...(aiCitations.length ? [{ heading: 'Citations', body: aiCitations.join('\n') }] : []),
      ],
      footer: 'AI-generated legal information for research purposes only. Not legal advice.',
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] overflow-hidden font-sans text-white/90">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-[500px] h-[500px] rounded-full bg-cyan-900/10 blur-[140px]" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-gold-900/10 blur-[140px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-10 pt-24 max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Network size={13} /> Visual Knowledge Architecture
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Legal Knowledge Base
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm mt-1 max-w-2xl">
              Comprehensive Indian legal resources — {total.toLocaleString()} statutory articles across {Math.max(categories.length - 1, 0)} categories
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-cyan-300">
            <Cpu size={16} />
            <span>Semantic Vector Graph Active</span>
          </div>
        </div>

        {/* ── VISUAL KNOWLEDGE NETWORK GRAPH (Connected Category Nodes) ───── */}
        <div className="card-glass-3d p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">Interconnected Jurisprudence</span>
            <h3 className="text-lg font-serif font-bold text-white mt-1">Indian Law Knowledge Network</h3>
          </div>

          {/* Connected Category Node Pills */}
          <div className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-4 z-10">
            {networkCategories.map((node) => {
              const Icon = node.icon;
              const isMatch = activeCategory.toLowerCase().includes(node.name.toLowerCase());
              return (
                <button
                  key={node.name}
                  onClick={() => {
                    const match = categories.find(c => c.toLowerCase().includes(node.name.toLowerCase()));
                    if (match) setActiveCategory(match);
                    else setSearch(node.name);
                  }}
                  className={`px-4 py-3 rounded-2xl border transition-all duration-300 flex items-center gap-3 group ${
                    isMatch
                      ? 'bg-gold-500/15 border-gold-500/50 shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-105'
                      : `${node.bg} ${node.border} hover:scale-105 hover:border-white/30`
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl bg-black/40 flex items-center justify-center ${node.color} group-hover:scale-110 transition-transform`}>
                    <Icon size={16} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-white group-hover:text-gold-300 transition-colors">{node.name}</p>
                    <p className="text-[9px] text-gray-400">Connected</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Flow Lines Indicator */}
          <div className="mt-6 pt-4 border-t border-white/[0.04] text-center text-[10px] text-gray-500 font-mono">
            Click any network category node to isolate statutory provisions & precedents
          </div>
        </div>

        {/* AI Search Stage (Style E Holographic AI Card) */}
        <TiltCard maxTilt={2} className="card-holographic-ai p-6 sm:p-8 rounded-3xl shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-cyan-400" />
            <h2 className="text-base font-serif font-bold text-white">
              Ask AI a Legal Question
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runAiSearch()}
                placeholder="Ask any Indian legal question — e.g. 'What laws apply to online consumer fraud?'"
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 shadow-inner"
              />
            </div>

            <button
              onClick={runAiSearch}
              disabled={aiLoading || !search.trim()}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-graphite-950 px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] disabled:opacity-40"
            >
              {aiLoading ? <Loader2 size={16} className="animate-spin" /> : <Bot size={16} />}
              <span>{aiLoading ? "Searching..." : "Ask Gemini"}</span>
            </button>
          </div>

          {aiError && (
            <div className="flex items-start gap-2.5 mt-4 text-xs text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl p-3.5">
              <AlertCircle size={15} className="flex-shrink-0 mt-0.5 text-red-400" />
              <span>{aiError}</span>
            </div>
          )}

          {aiLoading && (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="w-10 h-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-xs text-cyan-300 font-mono">Gemini is searching statutory nodes...</p>
            </div>
          )}

          {/* AI Response Display */}
          <AnimatePresence>
            {aiAnswer && !aiLoading && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 space-y-4"
              >
                <div className="bg-black/50 rounded-2xl p-5 border border-cyan-500/20 shadow-inner">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-300">
                        <Bot size={16} />
                      </div>
                      <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                        Gemini AI Response
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={copyAnswer}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-xs flex items-center gap-1.5 transition-colors"
                      >
                        {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                        <span>{copied ? "Copied" : "Copy"}</span>
                      </button>
                      <button
                        onClick={downloadAnswer}
                        className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs flex items-center gap-1.5 transition-colors border border-cyan-500/30"
                      >
                        <Download size={12} />
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>

                  <div className="prose prose-invert max-w-none text-xs sm:text-sm text-gray-200 leading-relaxed">
                    <MarkdownRenderer content={aiAnswer} />
                  </div>

                  {aiCitations.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-white/[0.06]">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gold-400 mb-2">
                        Statutory Citations
                      </p>
                      <ul className="text-xs text-gray-400 space-y-1">
                        {aiCitations.map((c, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-gold-400 text-[10px]">■</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {aiRecommendations && (
                  <Recommendations data={aiRecommendations} onTopicClick={(t) => setSearch(t)} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </TiltCard>

        {/* ── BROWSE KNOWLEDGE ARTICLES GRID ──────────────────────────────── */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-xl font-serif font-bold text-white">
              Browse Indexed Articles
            </h2>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {topCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-gold-500 text-graphite-950 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                      : "bg-white/[0.03] text-gray-400 border border-white/[0.06] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                onClick={() => setShowCategoryFilter(!showCategoryFilter)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.02] text-gray-400 border border-white/[0.06] hover:text-white transition-all flex items-center gap-1"
              >
                <span>More</span>
                <ChevronDown size={12} className={`transition-transform ${showCategoryFilter ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showCategoryFilter && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="card-glass-3d p-5 rounded-2xl overflow-hidden"
              >
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-3">All Indexed Categories</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat);
                        setShowCategoryFilter(false);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                        activeCategory === cat
                          ? "bg-gold-500 text-graphite-950 font-bold"
                          : "bg-white/[0.03] text-gray-300 hover:bg-white/[0.08]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cards Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={24} className="text-gold-400 animate-spin" />
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="card-legal-doc group p-5 text-left rounded-2xl flex flex-col justify-between h-full border border-white/[0.06] hover:border-gold-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400/90 bg-gold-500/10 px-2.5 py-0.5 rounded-md border border-gold-500/20 truncate max-w-[160px]">
                        {item.category}
                      </span>
                      <ChevronRight size={14} className="text-gray-500 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                    </div>

                    <h3 className="text-sm font-serif font-bold text-white group-hover:text-gold-300 transition-colors line-clamp-2 mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-gray-400 line-clamp-3 font-light leading-relaxed mb-4">
                      {item.content}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap pt-3 border-t border-white/[0.04] mt-auto">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[9px] text-gray-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/[0.05]">
                        #{tag}
                      </span>
                    ))}
                    {item.tags.length > 2 && (
                      <span className="text-[9px] text-gray-500">+{item.tags.length - 2}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Zero State */}
          {filtered.length === 0 && !loading && (
            <div className="text-center py-20 card-glass-3d p-8 rounded-3xl">
              <Scale size={32} className="text-gray-500 mx-auto mb-3 opacity-60" />
              <p className="text-sm text-gray-400 mb-4">No articles found matching your query.</p>
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="px-5 py-2 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold hover:bg-gold-500/20"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && !loading && filtered.length > 0 && (
            <div className="flex items-center justify-center gap-4 pt-6 border-t border-white/[0.06]">
              <button
                onClick={() => {
                  const prev = Math.max(0, page - 1);
                  setPage(prev);
                  fetchItems(search, activeCategory, prev);
                }}
                disabled={page === 0}
                className="px-4 py-2 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] rounded-xl text-xs font-semibold text-white/80 flex items-center gap-2 disabled:opacity-30 transition-all"
              >
                <ChevronLeft size={14} /> Previous
              </button>
              <span className="text-xs text-gray-400 font-mono">
                Page {page + 1} of {totalPages}
              </span>
              <button
                onClick={() => {
                  const next = Math.min(totalPages - 1, page + 1);
                  setPage(next);
                  fetchItems(search, activeCategory, next);
                }}
                disabled={page >= totalPages - 1}
                className="px-4 py-2 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] rounded-xl text-xs font-semibold text-white/80 flex items-center gap-2 disabled:opacity-30 transition-all"
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setSelectedItem(null)} 
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="card-legal-doc border border-gold-500/30 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col relative z-10 shadow-2xl bg-graphite-950"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06] bg-black/40">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-500/10 text-gold-400 text-[10px] font-bold uppercase tracking-wider mb-2 border border-gold-500/20">
                    {selectedItem.category}
                  </span>
                  <h2 className="text-xl font-serif font-bold text-white">
                    {selectedItem.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-gray-400 hover:text-white transition-colors self-start"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar">
                <div className="prose prose-invert max-w-none text-gray-300 text-xs sm:text-sm leading-relaxed">
                  <MarkdownRenderer content={selectedItem.content} />
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-white/[0.06]">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/[0.03] border border-white/[0.08] px-3 py-1 rounded-lg"
                    >
                      <Tag size={12} className="text-gold-400" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
