import { useState, useEffect } from "react";
import { evaluationService, type EvaluationDashboardData, type EvaluationTrend, type EvaluationCategory } from "../services/evaluationService";
import {
  Target, Zap, FileSearch, Globe, Mic, Brain, Shield,
  TrendingUp, TrendingDown, Activity, BarChart3,
  ChevronUp, ChevronDown, Cpu, Database
} from "lucide-react";
import { motion } from "framer-motion";
import TiltCard from "../components/TiltCard";

/* =========================================================
   TYPES
========================================================= */

interface Metric {
  id: string;
  label: string;
  icon: React.ElementType;
  value: number | null;
  unit: string;
  trend: number | null;
  trendLabel: string;
  color: string;
  ring: string;
  bg: string;
  category: "accuracy" | "performance" | "ai";
  description: string;
  lowerIsBetter?: boolean;
}

/* =========================================================
  METRIC DEFINITIONS
========================================================= */

const metrics: Metric[] = [
  {
    id: "accuracy", label: "Accuracy", icon: Target, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-emerald-400", ring: "stroke-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", category: "accuracy",
    description: "Overall correctness of AI-generated legal responses against evaluated reference answers.",
  },
  {
    id: "precision", label: "Precision", icon: Target, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-blue-400", ring: "stroke-blue-400", bg: "bg-blue-500/10 border-blue-500/20", category: "accuracy",
    description: "Proportion of predicted relevant legal results that were actually relevant.",
  },
  {
    id: "recall", label: "Recall", icon: Brain, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-violet-400", ring: "stroke-violet-400", bg: "bg-violet-500/10 border-violet-500/20", category: "accuracy",
    description: "Proportion of relevant legal information successfully retrieved by the system.",
  },
  {
    id: "f1", label: "F1 Score", icon: Activity, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-cyan-400", ring: "stroke-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20", category: "accuracy",
    description: "Harmonic mean of precision and recall used to evaluate balanced retrieval performance.",
  },
  {
    id: "response_time", label: "Response Time", icon: Zap, value: null, unit: "s", trend: null, trendLabel: "lower is better",
    color: "text-amber-400", ring: "stroke-amber-400", bg: "bg-amber-500/10 border-amber-500/20", category: "performance",
    description: "Average response latency from submitting a legal query to receiving the generated answer.", lowerIsBetter: true,
  },
  {
    id: "citation", label: "Citation Accuracy", icon: FileSearch, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-yellow-400", ring: "stroke-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20", category: "ai",
    description: "Correctness of legal acts, sections and case-law references included in generated answers.",
  },
  {
    id: "retrieval", label: "Knowledge Retrieval", icon: Brain, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-teal-400", ring: "stroke-teal-400", bg: "bg-teal-500/10 border-teal-500/20", category: "ai",
    description: "Relevance of documents retrieved from the legal knowledge base for the submitted query.",
  },
  {
    id: "semantic", label: "Semantic Search", icon: FileSearch, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-indigo-400", ring: "stroke-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20", category: "ai",
    description: "Top-k semantic retrieval performance across the indexed legal document collection.",
  },
  {
    id: "translation", label: "Translation Accuracy", icon: Globe, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-sky-400", ring: "stroke-sky-400", bg: "bg-sky-500/10 border-sky-500/20", category: "performance",
    description: "Quality of legal content translation across supported Indian regional languages.",
  },
  {
    id: "voice", label: "Voice Recognition", icon: Mic, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-orange-400", ring: "stroke-orange-400", bg: "bg-orange-500/10 border-orange-500/20", category: "performance",
    description: "Recognition quality for legal terminology in voice-based user queries.",
  },
  {
    id: "hallucination", label: "Hallucination Rate", icon: Shield, value: null, unit: "%", trend: null, trendLabel: "lower is better",
    color: "text-red-400", ring: "stroke-red-400", bg: "bg-red-500/10 border-red-500/20", category: "ai",
    description: "Percentage of evaluated responses containing unsupported or factually incorrect claims.", lowerIsBetter: true,
  },
  {
    id: "reliability", label: "Legal Reliability", icon: Shield, value: null, unit: "%", trend: null, trendLabel: "vs previous evaluation",
    color: "text-green-400", ring: "stroke-green-400", bg: "bg-green-500/10 border-green-500/20", category: "ai",
    description: "Overall reliability of responses based on legal correctness, citation quality and consistency.",
  },
];

/* =========================================================
   HELPERS & UTILS
========================================================= */

const getNormalizedMetricValue = (metric: Metric): number => {
  if (metric.value === null) return 0;
  if (metric.id === "hallucination") return Math.max(0, Math.min(100, 100 - metric.value));
  return Math.max(0, Math.min(100, metric.value));
};

const calculateOverallScore = (availableMetrics: Metric[]): number | null => {
  const qualityMetrics = availableMetrics.filter((m) => m.unit === "%" && m.id !== "hallucination" && m.value !== null);
  const hallucination = availableMetrics.find((m) => m.id === "hallucination");
  if (qualityMetrics.length === 0 && (!hallucination || hallucination.value === null)) return null;
  const qualityTotal = qualityMetrics.reduce((sum, m) => sum + getNormalizedMetricValue(m), 0);
  const qualityAverage = qualityMetrics.length ? qualityTotal / qualityMetrics.length : 0;
  const hallucinationScore = hallucination ? getNormalizedMetricValue(hallucination) : 0;
  return qualityMetrics.length && hallucination?.value !== null ? qualityAverage * 0.9 + hallucinationScore * 0.1 : qualityAverage;
};

const formatMetricValue = (value: number | null, unit = "") => value === null ? "N/A" : `${value}${unit}`;

/* =========================================================
   COMPONENTS
========================================================= */

function CircularProgress({ value, max = 100, size = 88, stroke = 7, color }: { value: number; max?: number; size?: number; stroke?: number; color: string; }) {
  const radius = (size - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.max(0, Math.min(value / max, 1));
  const offset = circumference * (1 - percentage);

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" className={color} strokeWidth={stroke} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
    </svg>
  );
}

function BarChart({ categoryBreakdown }: { categoryBreakdown: (EvaluationCategory & { color: string })[] }) {
  const maxValue = Math.max(...categoryBreakdown.map((item) => item.value));
  return (
    <div className="space-y-3">
      {categoryBreakdown.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="text-xs text-gray-400 w-28 flex-shrink-0 text-right">{item.label}</span>
          <div className="flex-1 h-5 bg-white/[0.05] rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${item.color} transition-all duration-1000 shadow-lg`} style={{ width: `${(item.value / maxValue) * 100}%` }} />
          </div>
          <span className="text-xs font-semibold text-gray-200 w-12 flex-shrink-0">{item.value}%</span>
        </div>
      ))}
    </div>
  );
}

function LineChart({ monthlyTrend }: { monthlyTrend: EvaluationTrend[] }) {
  const width = 560; const height = 160;
  const padding = { top: 20, bottom: 32, left: 32, right: 16 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const minY = 80; const maxY = 100;

  const xScale = (index: number) => padding.left + (index / (monthlyTrend.length - 1)) * innerWidth;
  const yScale = (value: number) => padding.top + (1 - (value - minY) / (maxY - minY)) * innerHeight;

  const createLine = (key: "accuracy" | "f1" | "retrieval") =>
    monthlyTrend.map((item, index) => `${index === 0 ? "M" : "L"}${xScale(index)},${yScale(item[key] ?? 0)}`).join(" ");

  const series = [
    { key: "accuracy" as const, color: "#34d399", label: "Accuracy" },
    { key: "f1" as const, color: "#60a5fa", label: "F1 Score" },
    { key: "retrieval" as const, color: "#a78bfa", label: "Retrieval" },
  ].filter((item) => monthlyTrend.some((month) => month[item.key] !== null));

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height: 160 }}>
        {[80, 85, 90, 95, 100].map((value) => (
          <g key={value}>
            <line x1={padding.left} x2={width - padding.right} y1={yScale(value)} y2={yScale(value)} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <text x={padding.left - 4} y={yScale(value) + 4} textAnchor="end" fontSize="9" fill="#6b7280">{value}</text>
          </g>
        ))}
        {monthlyTrend.map((item, index) => (
          <text key={item.month} x={xScale(index)} y={height - 6} textAnchor="middle" fontSize="9" fill="#6b7280">{item.month}</text>
        ))}
        {series.map((item) => (
          <path key={item.key} d={createLine(item.key)} fill="none" stroke={item.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {series.map((item) =>
          monthlyTrend.map((month, index) => (
            <circle key={`${item.key}-${index}`} cx={xScale(index)} cy={yScale(month[item.key] ?? 0)} r="3" fill={item.color} />
          ))
        )}
      </svg>
      <div className="flex items-center gap-5 mt-2 justify-center">
        {series.map((item) => (
          <div key={item.key} className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 rounded-full" style={{ background: item.color }} />
            <span className="text-xs text-gray-400">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function EvaluationMetricsPage() {
  const [dashboardData, setDashboardData] = useState<EvaluationDashboardData | null>(null);

  useEffect(() => {
    let mounted = true;
    evaluationService.getMetrics().then((data) => {
      if (mounted) setDashboardData(data);
    }).catch(() => {
      if (mounted) setDashboardData(null);
    });
    return () => { mounted = false; };
  }, []);

  const metricValues: Record<string, number | null> = {
    accuracy: dashboardData?.metrics.accuracy ?? null,
    precision: dashboardData?.metrics.precision ?? null,
    recall: dashboardData?.metrics.recall ?? null,
    f1: dashboardData?.metrics.f1 ?? null,
    response_time: dashboardData?.metrics.averageLatencyMs == null ? null : Number((dashboardData.metrics.averageLatencyMs / 1000).toFixed(2)),
    citation: dashboardData?.metrics.citationAccuracy ?? null,
    retrieval: dashboardData?.metrics.retrievalSuccessRate ?? null,
    semantic: null,
    translation: dashboardData?.metrics.translationAccuracy ?? null,
    voice: dashboardData?.metrics.voiceRecognition ?? null,
    hallucination: dashboardData?.metrics.unsupportedClaimRate ?? null,
    reliability: dashboardData?.metrics.legalReliability ?? null,
  };

  const liveMetrics = metrics.map((metric) => ({ ...metric, value: metricValues[metric.id] ?? null, trend: null }));
  const liveMonthlyTrend = dashboardData?.monthlyTrend || [];
  const liveCategoryBreakdown = (dashboardData?.categories || []).map((item, index) => ({
    ...item,
    color: ["bg-red-500", "bg-blue-500", "bg-yellow-500", "bg-emerald-500", "bg-cyan-500", "bg-violet-500", "bg-orange-500", "bg-pink-500"][index % 8],
  }));
  const ragEvaluation = {
    retrieval: dashboardData?.metrics.retrievalSuccessRate ?? null,
    citation: dashboardData?.metrics.citationCoverage ?? null,
    hallucination: dashboardData?.metrics.unsupportedClaimRate ?? null,
  };

  const [activeCategory, setActiveCategory] = useState<"all" | "accuracy" | "performance" | "ai">("all");
  const filtered = activeCategory === "all" ? liveMetrics : liveMetrics.filter((m) => m.category === activeCategory);

  const overallScore = calculateOverallScore(liveMetrics);
  const responseTime = liveMetrics.find((m) => m.id === "response_time")?.value ?? null;

  return (
    <div className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-7xl mx-auto space-y-10 min-h-screen">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            <Activity size={13} /> Empirical AI Benchmarking
          </div>
          <h1 className="text-3xl md:text-4xl font-playfair font-bold text-white">Evaluation Metrics</h1>
          <p className="text-gray-400 text-sm max-w-2xl leading-relaxed font-light">
            Evaluation of the AI Legal Assistant across response accuracy, retrieval quality, citation correctness, performance and hallucination control.
          </p>
        </div>
      </motion.div>

      {/* 4-Step Pipeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card-glass-3d rounded-2xl p-6 lg:p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <Database size={20} className="text-gold-400" />
          <h2 className="text-lg font-playfair font-bold text-gray-100">AI Evaluation Pipeline</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { title: "User Query", description: "Legal question submitted by the user." },
            { title: "Knowledge Retrieval", description: "Relevant legal documents retrieved from the knowledge base." },
            { title: "Gemini Generation", description: "Retrieved context is combined with Gemini-generated reasoning." },
            { title: "Validation", description: "Answer evaluated for accuracy, citations and unsupported claims." },
          ].map((item, index) => (
            <div key={item.title} className="relative p-5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 text-xs font-bold shadow-sm">
                  {index + 1}
                </div>
                <h3 className="text-sm font-semibold text-gray-200">{item.title}</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-light">{item.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <TiltCard maxTilt={6}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="card-metallic-courtroom rounded-2xl flex flex-col items-center justify-center gap-4 py-10 relative overflow-hidden group h-full">
            <div className="absolute inset-0 bg-gradient-to-b from-gold-500/10 to-transparent pointer-events-none" />
            <div className="relative flex items-center justify-center">
              <CircularProgress value={overallScore ?? 0} size={140} stroke={10} color="stroke-gold-400" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-playfair font-bold text-gold-400 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]">{formatMetricValue(overallScore, "%")}</span>
                <span className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-semibold">Overall</span>
              </div>
            </div>
            <div className="text-center z-10">
              <p className="text-lg font-playfair font-bold text-gray-100">Platform Score</p>
              <p className="text-xs text-gray-400 mt-0.5 font-light">Normalized AI quality benchmark</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20 mt-1 z-10 font-semibold">
              <TrendingUp size={12} /> {dashboardData ? `${dashboardData.count} evaluations` : "Loading evaluations"}
            </div>
          </motion.div>
        </TiltCard>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: "Accuracy", value: formatMetricValue(dashboardData?.metrics.accuracy ?? null, "%"), icon: Target, color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", change: "No baseline", good: false },
            { label: "F1 Score", value: formatMetricValue(dashboardData?.metrics.f1 ?? null, "%"), icon: Activity, color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", change: "No baseline", good: false },
            { label: "Response Time", value: formatMetricValue(responseTime, "s"), icon: Zap, color: "bg-amber-500/10 text-amber-400 border-amber-500/20", change: "No baseline", good: false },
            { label: "Citation Accuracy", value: formatMetricValue(dashboardData?.metrics.citationAccuracy ?? null, "%"), icon: FileSearch, color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", change: "No baseline", good: false },
            { label: "Hallucination Rate", value: formatMetricValue(ragEvaluation.hallucination, "%"), icon: Shield, color: "bg-red-500/10 text-red-400 border-red-500/20", change: "No baseline", good: false },
            { label: "Legal Reliability", value: formatMetricValue(dashboardData?.metrics.legalReliability ?? null, "%"), icon: Cpu, color: "bg-green-500/10 text-green-400 border-green-500/20", change: "No baseline", good: false },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <TiltCard key={stat.label} maxTilt={6}>
                <div className="card-glass-3d rounded-2xl p-5 hover:border-gold-500/40 transition-colors h-full flex flex-col justify-between">
                  <div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 border ${stat.color}`}>
                      <Icon size={18} className="text-current" />
                    </div>
                    <p className="text-2xl font-playfair font-bold text-gray-100">{stat.value}</p>
                    <p className="text-xs text-gray-400 mt-1 font-medium">{stat.label}</p>
                  </div>
                  <div className={`flex items-center gap-1 text-[11px] mt-3 ${stat.good ? "text-emerald-400" : "text-gray-500"}`}>
                    {stat.good ? <ChevronUp size={12} /> : <ChevronDown size={12} />} {stat.change}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </motion.div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {(["all", "accuracy", "performance", "ai"] as const).map((category) => (
          <button 
            key={category} 
            onClick={() => setActiveCategory(category)} 
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeCategory === category 
                ? "bg-gold-500/20 border border-gold-500/40 text-gold-300 shadow-[0_0_15px_rgba(234,179,8,0.25)]" 
                : "bg-white/[0.03] border border-white/[0.05] text-gray-400 hover:text-gray-200 hover:bg-white/[0.08]"
            }`}
          >
            {category === "all" ? "All Metrics" : category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((metric, i) => {
          const Icon = metric.icon;
          const isLowerBetter = metric.lowerIsBetter === true;
          const trendIsGood = metric.trend !== null && (isLowerBetter ? metric.trend < 0 : metric.trend > 0);
          const displayProgress = metric.value === null ? 0 : metric.id === "hallucination" ? 100 - metric.value : metric.value;

          return (
            <TiltCard key={metric.id} maxTilt={6}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.05 }} 
                className={`card-glass-3d rounded-2xl p-6 border transition-transform h-full flex flex-col justify-between ${metric.bg}`}
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.05] border border-white/[0.08]">
                        <Icon size={18} className={metric.color} />
                      </div>
                      <div>
                        <p className="text-base font-bold text-gray-100">{metric.label}</p>
                        <p className="text-[10px] text-gray-400 capitalize font-medium uppercase tracking-wider">{metric.category}</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${trendIsGood ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/[0.05] text-gray-400 border-white/[0.1]"}`}>
                      {trendIsGood ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {metric.trend === null ? "No baseline" : `${metric.trend > 0 ? "+" : ""}${metric.trend}${metric.unit}`}
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="relative flex items-center justify-center flex-shrink-0">
                      <CircularProgress value={displayProgress} max={100} size={84} stroke={8} color={metric.ring} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-sm font-bold ${metric.color}`}>{formatMetricValue(metric.value, metric.unit)}</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-300 leading-relaxed font-light">{metric.description}</p>
                      <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-wider font-semibold">{metric.trendLabel}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-1000 ${metric.id === "hallucination" ? "bg-emerald-400" : (metric.value ?? 0) >= 93 ? "bg-emerald-400" : (metric.value ?? 0) >= 85 ? "bg-amber-400" : "bg-orange-400"}`} style={{ width: `${displayProgress}%` }} />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-[10px] font-medium text-gray-500">0%</span>
                    <span className="text-[10px] font-medium text-gray-500">100%</span>
                  </div>
                </div>
              </motion.div>
            </TiltCard>
          );
        })}
      </div>

      {/* Monthly Trend & Breakdown */}
      {(liveMonthlyTrend.length > 0 || liveCategoryBreakdown.length > 0) && (
        <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.05]">
          {liveMonthlyTrend.length > 0 && (
            <div className="card-glass-3d rounded-2xl p-6">
              <h3 className="text-base font-playfair font-bold text-gray-100 mb-4 flex items-center gap-2">
                <BarChart3 size={18} className="text-cyan-400" /> Longitudinal Evaluation Trend
              </h3>
              <LineChart monthlyTrend={liveMonthlyTrend} />
            </div>
          )}

          {liveCategoryBreakdown.length > 0 && (
            <div className="card-glass-3d rounded-2xl p-6">
              <h3 className="text-base font-playfair font-bold text-gray-100 mb-4 flex items-center gap-2">
                <Target size={18} className="text-gold-400" /> Category Performance Breakdown
              </h3>
              <BarChart categoryBreakdown={liveCategoryBreakdown} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
