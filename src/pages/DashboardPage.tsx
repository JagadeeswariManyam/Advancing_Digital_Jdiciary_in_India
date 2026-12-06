import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale, CheckCircle2, Clock, Brain, Activity, Server, Zap,
  FileText, Gavel, Users, User, Search, MessageSquare,
  AlertCircle, ArrowUpRight, ArrowDownRight, BarChart3, PieChart,
  LineChart, FilePlus, Briefcase, Calendar, ChevronDown, Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  change?: string;
  up?: boolean;
  color: string;
}

function StatCard({ icon: Icon, label, value, change, up, color }: StatCardProps) {
  const bgClass = color.split(' ')[0];
  const textClass = color.split(' ')[1] || 'text-white';
  
  return (
    <TiltCard 
      maxTilt={6}
      className="card-glass-3d group p-5 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.15)]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center flex-shrink-0 border border-white/10 shadow-inner group-hover:scale-110 transition-transform`}>
          <Icon size={22} className={textClass} />
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-white/5 border border-white/10 ${up ? 'text-emerald-400' : 'text-red-400'}`}>
            {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {change}
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-white mb-1 tracking-tight">{value}</p>
      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{label}</p>
    </TiltCard>
  );
}

const monthlyData = [
  { month: 'Jan', resolved: 420, pending: 180 },
  { month: 'Feb', resolved: 480, pending: 160 },
  { month: 'Mar', resolved: 550, pending: 200 },
  { month: 'Apr', resolved: 610, pending: 170 },
  { month: 'May', resolved: 720, pending: 190 },
  { month: 'Jun', resolved: 890, pending: 210 },
];

const categoryData = [
  { name: 'Criminal', count: 3420, color: 'bg-red-500' },
  { name: 'Civil', count: 2850, color: 'bg-blue-500' },
  { name: 'Constitutional', count: 1240, color: 'bg-amber-500' },
  { name: 'Service', count: 980, color: 'bg-emerald-500' },
  { name: 'Consumer', count: 760, color: 'bg-purple-500' },
  { name: 'IPR', count: 420, color: 'bg-cyan-500' },
  { name: 'Cyber', count: 310, color: 'bg-orange-500' },
  { name: 'Environmental', count: 180, color: 'bg-teal-500' },
];

const recentActivities = [
  { action: 'Case Search', detail: 'Searched case W.P. (C) 1234/2024', time: '2 min ago', role: 'Lawyer', icon: Search },
  { action: 'Chat Query', detail: 'Asked about Section 498A IPC', time: '5 min ago', role: 'Citizen', icon: MessageSquare },
  { action: 'Judgment Upload', detail: 'Uploaded judgment FAO 567/2024', time: '12 min ago', role: 'Lawyer', icon: FileText },
  { action: 'Case Filing', detail: 'Generated Consumer Complaint draft', time: '18 min ago', role: 'Citizen', icon: FilePlus },
  { action: 'Document Gen', detail: 'Generated Legal Notice', time: '25 min ago', role: 'Lawyer', icon: Briefcase },
  { action: 'Chat Query', detail: 'Asked about divorce under Hindu Marriage Act', time: '30 min ago', role: 'Citizen', icon: MessageSquare },
  { action: 'Knowledge Base', detail: 'Viewed Article 21 — Right to Life', time: '32 min ago', role: 'Student', icon: Brain },
  { action: 'Voice Query', detail: 'Asked about RTI filing via voice', time: '45 min ago', role: 'Citizen', icon: MessageSquare },
  { action: 'Judgment Upload', detail: 'Uploaded Supreme Court judgment', time: '1 hr ago', role: 'Lawyer', icon: FileText },
  { action: 'Case Search', detail: 'Searched cyber crime case', time: '1 hr ago', role: 'Citizen', icon: Search },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total_cases: 12458, resolved_cases: 8932, pending_cases: 3526, ai_queries_processed: 87654 });
  const [systemHealth, setSystemHealth] = useState('Healthy');
  const [backendStatus, setBackendStatus] = useState('Connected');
  const [aiStatus, setAiStatus] = useState('Active');
  const [activities] = useState(recentActivities);
  const [roleView, setRoleView] = useState<'Citizen' | 'Lawyer' | 'Judge'>(
    user?.role === 'Lawyer' || user?.role === 'Judge' ? user.role : 'Citizen'
  );

  useEffect(() => {
    async function fetchData() {
      try {
        const [{ stats }, { status }] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getSystemStatus()
        ]);
        setStats({
          total_cases: stats.totalCases || 12458,
          resolved_cases: stats.resolvedCases || 8932,
          pending_cases: stats.pendingCases || 3526,
          ai_queries_processed: stats.aiQueriesProcessed || 87654
        });
        setSystemHealth(status.systemHealth);
        setBackendStatus(status.backendStatus);
        setAiStatus(status.aiStatus);
      } catch {
        // Keep fallback dashboard metrics if API is unavailable
      }
    }
    fetchData();
  }, []);

  const role = user?.role || 'Citizen';
  const viewRole = user?.role === 'Admin' ? roleView : role;

  const citizenStats = [
    { icon: FileText, label: 'My Cases', value: 4, color: 'bg-blue-500/20 text-blue-400' },
    { icon: Clock, label: 'Pending', value: 2, color: 'bg-amber-500/20 text-amber-400' },
    { icon: CheckCircle2, label: 'Resolved', value: 2, color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: Calendar, label: 'Upcoming Hearings', value: 3, color: 'bg-purple-500/20 text-purple-400' },
  ];

  const lawyerStats = [
    { icon: Users, label: 'Clients', value: 12, color: 'bg-cyan-500/20 text-cyan-400' },
    { icon: FileText, label: 'Case List', value: 28, color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: Brain, label: 'Research', value: 156, color: 'bg-purple-500/20 text-purple-400' },
    { icon: Clock, label: 'Pending Hearings', value: 8, color: 'bg-amber-500/20 text-amber-400' },
  ];

  const judgeStats = [
    { icon: Gavel, label: 'Assigned Cases', value: 42, color: 'bg-gold-500/20 text-gold-400' },
    { icon: Clock, label: 'Pending Judgments', value: 7, color: 'bg-amber-500/20 text-amber-400' },
    { icon: FileText, label: 'AI Summaries', value: 23, color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: Calendar, label: 'Recent Hearings', value: 5, color: 'bg-purple-500/20 text-purple-400' },
  ];

  const currentRoleStats = viewRole === 'Citizen' ? citizenStats : viewRole === 'Lawyer' ? lawyerStats : judgeStats;

  // ── 1. CITIZEN DASHBOARD: "CITIZEN — DIGITAL LEGAL COMPANION" ────────
  const renderCitizenTop = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="card-glass-3d bg-gradient-to-br from-blue-950/40 via-graphite-900/90 to-[#0a1030]/80 border border-blue-500/30 rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        {/* Floating AI Companion Orb Animation */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/4" />
        <div className="absolute top-6 right-8 hidden lg:flex flex-col items-center">
          <motion.div
            animate={{ y: [0, -8, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-transparent border border-cyan-400/40 backdrop-blur-xl flex items-center justify-center shadow-[0_0_35px_rgba(6,182,212,0.3)]"
          >
            <Sparkles size={36} className="text-cyan-300 animate-spin-slow" />
          </motion.div>
          <span className="text-[10px] text-cyan-300/80 font-bold uppercase tracking-widest mt-2">Active AI Companion</span>
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
            <User size={14} /> CITIZEN — DIGITAL LEGAL COMPANION
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3 tracking-tight">
            Welcome back, {user?.name || 'Citizen'}
          </h2>
          <p className="text-blue-100/70 text-base font-light mb-8 leading-relaxed">
            Your Digital Legal Companion is ready. How can we assist you with your legal matters, court filings, or statutory queries today?
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/chatbot"
              className="flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] text-sm font-semibold hover:-translate-y-0.5"
            >
              <MessageSquare size={18} /> Ask Legal Question
            </Link>
            <Link
              to="/search"
              className="flex items-center gap-2.5 px-6 py-3 bg-white/[0.04] hover:bg-white/[0.08] text-white rounded-xl transition-all border border-white/[0.1] text-sm font-medium backdrop-blur-md hover:-translate-y-0.5"
            >
              <Search size={18} /> Search Cases
            </Link>
            <Link
              to="/documents"
              className="flex items-center gap-2.5 px-6 py-3 bg-white/[0.04] hover:bg-white/[0.08] text-white rounded-xl transition-all border border-white/[0.1] text-sm font-medium backdrop-blur-md hover:-translate-y-0.5"
            >
              <FileText size={18} /> Document Help
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-2 text-xs text-blue-200/80 bg-blue-500/10 w-fit px-4 py-2 rounded-full border border-blue-500/20 backdrop-blur-md">
            <AlertCircle size={14} className="text-blue-400" /> AI provides legal information assistance, not formal legal advice.
          </div>
        </div>
      </div>
    </motion.div>
  );

  // ── 2. LAWYER DASHBOARD: "LAWYER — LEGAL RESEARCH COMMAND CENTER" ───
  const renderLawyerTop = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Briefcase size={14} /> LAWYER — LEGAL RESEARCH COMMAND CENTER
          </div>
          <h2 className="text-2xl font-serif font-bold text-white flex items-center gap-3">
            Digital Law Library & Research Command
          </h2>
        </div>
        <Link
          to="/research"
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/20 transition-all shadow-md"
        >
          <Brain size={16} /> Open Deep Research
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Cases Overview (Style D Case File Card) */}
        <div className="lg:col-span-2 card-case-file p-6 rounded-2xl shadow-xl">
          <h3 className="text-xs font-bold text-gray-300 mb-5 flex items-center gap-2 uppercase tracking-wider">
            <Gavel size={16} className="text-cyan-400"/> Active Cases Overview
          </h3>
          <div className="space-y-3">
            {[
              { case: 'W.P. (C) 1234/2024', client: 'TechCorp India', status: 'Hearing Tomorrow', type: 'IPR' },
              { case: 'CS(OS) 567/2023', client: 'Sharma & Co.', status: 'Drafting Reply', type: 'Civil' },
              { case: 'ARB.P. 89/2024', client: 'Global Exports', status: 'Pending Order', type: 'Commercial' },
            ].map((c, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-colors">
                <div>
                  <p className="text-sm font-semibold text-white">{c.case}</p>
                  <p className="text-xs text-cyan-200/60 mt-0.5">{c.client}</p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">{c.status}</span>
                  <p className="text-[10px] text-gray-500 mt-1.5 font-medium">{c.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Research Timeline (Style F Timeline Card) */}
        <div className="card-timeline p-6 rounded-2xl shadow-xl">
          <h3 className="text-xs font-bold text-gray-300 mb-5 flex items-center gap-2 uppercase tracking-wider">
            <Brain size={16} className="text-purple-400"/> Research Timeline
          </h3>
          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-[1px] before:bg-gradient-to-b before:from-cyan-400/40 before:via-white/10 before:to-transparent">
            {[
              { title: 'Analyzed SC judgment on data privacy', time: '2h ago', active: true },
              { title: 'Cross-referenced Section 43A IT Act', time: '4h ago', active: false },
              { title: 'Generated summary for client briefing', time: 'Yesterday', active: false }
            ].map((t, i) => (
              <div key={i} className="relative flex items-start gap-4">
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 z-10 ${t.active ? 'bg-cyan-500 border-cyan-900 shadow-[0_0_10px_rgba(6,182,212,0.6)]' : 'bg-graphite-900 border-white/20'}`} />
                <div className="flex-1 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-colors">
                  <p className="text-xs font-medium text-gray-200 leading-relaxed">{t.title}</p>
                  <p className="text-[10px] text-gray-500 mt-1.5">{t.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );

  // ── 3. JUDGE DASHBOARD: "JUDGE — JUDICIAL WORKSPACE" ────────────────
  const renderJudgeTop = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-amber-500/20 pb-5 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Scale size={14} /> JUDGE — JUDICIAL WORKSPACE
          </div>
          <h2 className="text-2xl font-serif font-bold text-white flex items-center gap-3">
            Judicial Decision Support Workspace
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs text-amber-300/90 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/30 backdrop-blur-md shadow-inner">
          <AlertCircle size={14} className="text-amber-400" />
          <span>AI-generated information requires human verification</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Cause List (Style G Metallic Courtroom Card) */}
        <div className="lg:col-span-3 card-metallic-courtroom p-6 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-[0.03] pointer-events-none transform -rotate-12">
            <Scale size={280} />
          </div>
          <h3 className="text-xs font-bold text-amber-300 mb-5 flex items-center gap-2 uppercase tracking-wider relative z-10">
            <Calendar size={16} className="text-amber-400"/> Today's Cause List
          </h3>
          <div className="space-y-3 relative z-10">
            {[
              { sno: '1', case: 'Crl.A. 45/2024', parties: 'State vs. Raj Kumar', stage: 'Final Arguments' },
              { sno: '2', case: 'W.P. (C) 112/2024', parties: 'Environment NGO vs. Union', stage: 'Admission' },
              { sno: '3', case: 'CS(OS) 89/2023', parties: 'ABC Corp vs. XYZ Ltd', stage: 'Framing of Issues' },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-amber-900/20 hover:border-amber-500/30 transition-colors">
                <span className="text-xs font-bold text-amber-500/80 w-4">{c.sno}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{c.case}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.parties}</p>
                </div>
                <span className="text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20">{c.stage}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Pending Judgments Stack Card */}
        <div className="card-metallic-courtroom p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-xl border-amber-500/30">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 flex items-center justify-center mb-4 border border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
            <FileText size={28} className="text-amber-400" />
          </div>
          <h4 className="text-4xl font-serif font-bold text-white mb-1">7</h4>
          <p className="text-xs font-bold text-amber-200/70 uppercase tracking-widest">Pending Judgments</p>
          <Link
            to="/judge/pending"
            className="mt-6 px-5 py-2.5 w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-graphite-950 font-bold rounded-xl transition-all text-xs tracking-wider shadow-md hover:-translate-y-0.5 text-center"
          >
            Review Drafts
          </Link>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="p-6 lg:p-10 pt-20 lg:pt-12 max-w-7xl mx-auto space-y-10 min-h-screen bg-[#0a0a0f] text-gray-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white flex items-center gap-3">
            <Scale className="text-gold-400" />
            <span>Legal Analytics Dashboard</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Real-time insights across Indian E-Courts and AI Legal Assistant usage
          </p>
        </div>

        <div className="flex items-center gap-4">
          {user?.role === 'Admin' && (
            <div className="relative">
              <select
                value={roleView}
                onChange={(e) => setRoleView(e.target.value as 'Citizen' | 'Lawyer' | 'Judge')}
                className="bg-white/5 border border-white/10 text-white text-xs py-2 pr-8 pl-3 rounded-lg appearance-none cursor-pointer hover:bg-white/10 transition-colors focus:outline-none focus:border-gold-500/50"
              >
                <option value="Citizen" className="bg-graphite-900">Citizen View</option>
                <option value="Lawyer" className="bg-graphite-900">Lawyer View</option>
                <option value="Judge" className="bg-graphite-900">Judge View</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          )}

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-xs text-emerald-400 font-semibold tracking-wide">System Online</span>
          </div>
        </div>
      </div>

      {/* Role-Specific Top Section */}
      {viewRole === 'Citizen' && renderCitizenTop()}
      {viewRole === 'Lawyer' && renderLawyerTop()}
      {viewRole === 'Judge' && renderJudgeTop()}

      {/* Role-specific Stats */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <h2 className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">{viewRole} Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {currentRoleStats.map((s) => (
            <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color} />
          ))}
        </div>
      </motion.div>

      {/* Global Stats */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <h2 className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">Platform Analytics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard icon={Scale} label="Total Cases" value={stats.total_cases.toLocaleString()} change="+12.5%" up color="bg-blue-500/20 text-blue-400" />
          <StatCard icon={CheckCircle2} label="Resolved Cases" value={stats.resolved_cases.toLocaleString()} change="+8.3%" up color="bg-emerald-500/20 text-emerald-400" />
          <StatCard icon={Clock} label="Pending Cases" value={stats.pending_cases.toLocaleString()} change="-2.1%" up={false} color="bg-amber-500/20 text-amber-400" />
          <StatCard icon={Brain} label="AI Queries" value={stats.ai_queries_processed.toLocaleString()} change="+24.7%" up color="bg-purple-500/20 text-purple-400" />
        </div>
      </motion.div>

      {/* Charts Row */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="card-glass-3d p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
              <BarChart3 size={18} className="text-amber-400" /> Monthly Case Trends
            </h2>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-2 text-gray-400"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" /> Resolved</span>
              <span className="flex items-center gap-2 text-gray-400"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.5)]" /> Pending</span>
            </div>
          </div>
          <div className="space-y-4">
            {monthlyData.map((d) => {
              const total = d.resolved + d.pending;
              const resolvedPct = (d.resolved / total) * 100;
              return (
                <div key={d.month} className="group">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-gray-300 font-semibold w-8">{d.month}</span>
                    <span className="text-gray-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">{total} cases</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden flex border border-white/5">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-l-full transition-all duration-500 group-hover:brightness-110" style={{ width: `${resolvedPct}%` }} />
                    <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-r-full transition-all duration-500 group-hover:brightness-110" style={{ width: `${100 - resolvedPct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card-glass-3d p-6 rounded-2xl shadow-lg">
          <h2 className="text-base font-serif font-bold text-white mb-8 flex items-center gap-2">
            <PieChart size={18} className="text-amber-400" /> Cases by Category
          </h2>
          <div className="space-y-4">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-4 group">
                <span className="text-xs font-semibold text-gray-300 w-24 truncate">{cat.name}</span>
                <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div className={`h-full ${cat.color} rounded-full transition-all duration-700 opacity-80 group-hover:opacity-100 shadow-[0_0_10px_rgba(255,255,255,0.1)]`} style={{ width: `${(cat.count / 3420) * 100}%` }} />
                </div>
                <span className="text-xs font-mono text-gray-400 w-10 text-right">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* AI Growth Chart */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="card-glass-3d p-6 rounded-2xl shadow-lg">
        <h2 className="text-base font-serif font-bold text-white mb-6 flex items-center gap-2">
          <LineChart size={18} className="text-purple-400" /> AI Query Growth Trend
        </h2>
        <div className="flex items-end gap-2 h-44 px-2 mt-4">
          {[12, 18, 24, 35, 42, 58, 72, 85, 98, 112, 135, 156].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
              <div className="w-full bg-gradient-to-t from-purple-600/40 to-purple-400/80 rounded-t-md transition-all duration-500 group-hover:from-purple-500/60 group-hover:to-purple-300 border-t border-x border-purple-400/20 shadow-[0_0_10px_rgba(168,85,247,0.2)]" style={{ height: `${(val / 156) * 100}%` }} />
              <span className="text-[10px] font-mono text-gray-500">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Row: Recent Activities & System Health */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="card-glass-3d p-6 rounded-2xl shadow-lg lg:col-span-2">
          <h2 className="text-base font-serif font-bold text-white mb-6 flex items-center gap-2">
            <Activity size={18} className="text-emerald-400" /> Recent Legal Activities
          </h2>
          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
            {activities.map((act, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-colors">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <act.icon size={16} className="text-gold-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{act.action}</p>
                  <p className="text-[11px] text-gray-400 truncate mt-0.5">{act.detail}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/10 text-gray-300 border border-white/10">{act.role}</span>
                  <p className="text-[9px] text-gray-500 mt-1">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="card-glass-3d p-6 rounded-2xl shadow-lg flex flex-col">
          <h2 className="text-base font-serif font-bold text-white mb-6 flex items-center gap-2">
            <Server size={18} className="text-blue-400" /> System Status
          </h2>
          <div className="space-y-3.5 flex-1">
            {[
              { label: 'System Health', value: systemHealth, icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
              { label: 'Flask Backend', value: backendStatus, icon: Server, color: 'text-blue-400', bg: 'bg-blue-500/10' },
              { label: 'AI Engine (Gemini)', value: aiStatus, icon: Zap, color: 'text-purple-400', bg: 'bg-purple-500/10' },
              { label: 'Database (MongoDB)', value: 'Connected', icon: DatabaseIcon, color: 'text-amber-400', bg: 'bg-amber-500/10' },
              { label: 'Active Users', value: '1,247', icon: Users, color: 'text-white', bg: 'bg-white/10' },
              { label: 'Avg Response Time', value: '1.2s', icon: Brain, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${item.bg}`}>
                    <item.icon size={13} className={item.color} />
                  </div>
                  <span className="text-xs text-gray-300 font-medium">{item.label}</span>
                </div>
                <span className="text-xs font-mono font-bold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/10">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 mt-4 border-t border-white/10">
            <div className="flex items-start gap-2">
              <AlertCircle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-500 leading-relaxed font-medium">All systems operational. Last updated: {new Date().toLocaleTimeString()}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DatabaseIcon({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}
