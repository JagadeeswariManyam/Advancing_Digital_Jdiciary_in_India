import { useState, useEffect } from 'react';
import { Scale, Search, Filter, FilePlus, Calendar, Loader2, Users, Brain, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { caseFilingService } from '../services/caseFilingService';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

interface LawyerCaseItem {
  _id: string;
  caseNumber?: string;
  title: string;
  court?: string;
  status: string;
  nextHearingDate: string | null;
  category: string;
  client?: string;
}

const mockCases: LawyerCaseItem[] = [
  { _id: '1', caseNumber: 'CIV/2024/001', title: 'Kumar vs. State — Land Acquisition', court: 'Delhi High Court', status: 'Hearing Scheduled', nextHearingDate: '2024-08-14', category: 'Civil', client: 'Ramesh Kumar' },
  { _id: '2', caseNumber: 'CRM/2024/045', title: 'State vs. Singh — IPC 420', court: 'Sessions Court Pune', status: 'Arguments Ongoing', nextHearingDate: '2024-08-17', category: 'Criminal', client: 'Priya Singh' },
  { _id: '3', caseNumber: 'FAM/2024/110', title: 'Gupta Divorce Proceedings', court: 'Family Court Mumbai', status: 'Under Mediation', nextHearingDate: '2024-08-25', category: 'Family', client: 'Neha Gupta' },
  { _id: '4', caseNumber: 'CON/2024/067', title: 'Consumer Fraud — Insurance Denial', court: 'Consumer Forum', status: 'Pending', nextHearingDate: '2024-09-02', category: 'Consumer', client: 'Vikram Shah' },
  { _id: '5', caseNumber: 'LAB/2024/033', title: 'Wrongful Termination — IT Company', court: 'Labour Court Bengaluru', status: 'Resolved', nextHearingDate: null, category: 'Labour', client: 'Arjun Nair' },
  { _id: '6', caseNumber: 'WP/2024/009', title: 'Environmental PIL — Factory Pollution', court: 'Bombay High Court', status: 'Hearing Scheduled', nextHearingDate: '2024-09-10', category: 'Writ Petition', client: 'Citizen Forum' },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Under Review': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Resolved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Hearing Scheduled': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Arguments Ongoing': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'Under Mediation': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
};

const statuses = ['All', 'Pending', 'Hearing Scheduled', 'Arguments Ongoing', 'Resolved'];

export default function LawyerCasesPage() {
  const navigate = useNavigate();
  const [cases, setCases] = useState<LawyerCaseItem[]>(mockCases);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    (async () => {
      try {
        const res = await caseFilingService.getCases();
        if (res.cases?.length) {
          setCases(res.cases.map((c) => ({
            _id: c._id,
            caseNumber: c.caseNumber,
            title: c.title,
            court: c.courtName || c.courtType,
            status: c.status,
            nextHearingDate: c.nextHearingDate ?? null,
            category: c.category,
            client: typeof c.filedBy === 'object' ? c.filedBy?.name : undefined,
          })));
        }
      } catch {
        // keep mock data
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = cases.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      (c.caseNumber || '').toLowerCase().includes(search.toLowerCase()) ||
      (c.client || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || c.status === filter;
    return matchSearch && matchFilter;
  });

  const activeCount = cases.filter((c) => c.status !== 'Resolved').length;
  const resolvedCount = cases.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="p-6 lg:p-10 pt-24 max-w-6xl mx-auto space-y-8 min-h-screen font-sans">
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Briefcase size={13} /> Advocate Practice Portfolio
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
            Counsel Workspace
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">Manage active court appearances, case files, and client briefs</p>
        </div>
        <button 
          onClick={() => navigate('/case-filing')} 
          className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-graphite-950 font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105 active:scale-95"
        >
          <FilePlus size={15} /> Open New Matter
        </button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-5"
      >
        <TiltCard maxTilt={5} className="card-glass-3d p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
            <Users size={22} />
          </div>
          <div>
            <p className="text-3xl font-bold text-white tracking-tight">{cases.length}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Total Matters</p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={5} className="card-glass-3d p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
            <Scale size={22} />
          </div>
          <div>
            <p className="text-3xl font-bold text-white tracking-tight">{activeCount}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Active in Court</p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={5} className="card-glass-3d p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400">
            <Brain size={22} />
          </div>
          <div>
            <p className="text-3xl font-bold text-white tracking-tight">{resolvedCount}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Orders Pronounced</p>
          </div>
        </TiltCard>
      </motion.div>

      {/* Filter / Search Bar */}
      <div className="card-glass-3d p-3 rounded-2xl flex flex-col sm:flex-row gap-3 shadow-lg">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by case, client, or court..."
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-all shadow-inner"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap px-1">
          <Filter size={13} className="text-gray-500 mr-1" />
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === s
                  ? 'bg-cyan-500 text-graphite-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                  : 'bg-white/[0.02] text-gray-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Cases List */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={28} className="animate-spin text-cyan-500" />
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((c, i) => (
            <motion.div 
              key={c._id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.04 }}
            >
              <TiltCard maxTilt={3} className="card-case-file p-5 sm:p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t-cyan-500">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap mb-2">
                    <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">{c.caseNumber || 'Draft File'}</span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[c.status] || statusColors['Pending']}`}>
                      {c.status}
                    </span>
                    <span className="text-[10px] bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded text-gray-400">
                      {c.category}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {c.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-5 text-xs text-gray-400 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{c.court}</span>
                    </div>
                    {c.client && (
                      <div className="flex items-center gap-1.5 text-gray-300">
                        <Users size={12} className="text-gray-500" />
                        <span>Client: <strong>{c.client}</strong></span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end justify-between gap-3 flex-shrink-0 bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                  <div className="sm:text-right">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-semibold mb-0.5">Hearing Appearance</span>
                    {c.nextHearingDate ? (
                      <div className="flex items-center gap-1.5 text-xs text-cyan-300 font-semibold sm:justify-end">
                        <Calendar size={12} />
                        <span>{new Date(c.nextHearingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-500 italic">Unscheduled</span>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="card-glass-3d text-center py-16 rounded-3xl">
              <Briefcase size={40} className="text-gray-600 mx-auto mb-3 opacity-50" />
              <p className="text-sm text-gray-400">No client matters found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
