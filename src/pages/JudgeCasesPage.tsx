import { useState } from 'react';
import { Scale, Search, Filter, Calendar, Gavel, Clock, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const cases = [
  { _id: '1', caseNumber: 'CIV/2024/1234', title: 'Sharma vs. State of Maharashtra', court: 'Bombay High Court', status: 'Hearing Scheduled', nextHearingDate: '2024-08-15', category: 'Civil', priority: 'High' },
  { _id: '2', caseNumber: 'CRM/2024/567', title: 'State vs. Gupta', court: 'Delhi District Court', status: 'Under Review', nextHearingDate: '2024-08-18', category: 'Criminal', priority: 'Medium' },
  { _id: '3', caseNumber: 'WP/2024/890', title: 'RTI Appeal — Ministry of Finance', court: 'Delhi High Court', status: 'Arguments Heard', nextHearingDate: '2024-08-20', category: 'Writ Petition', priority: 'High' },
  { _id: '4', caseNumber: 'FAM/2024/321', title: 'Mehta vs. Mehta (Divorce)', court: 'Family Court Mumbai', status: 'Awaiting Documents', nextHearingDate: '2024-08-22', category: 'Family', priority: 'Low' },
  { _id: '5', caseNumber: 'CON/2024/654', title: 'Consumer Complaint — XYZ Electronics', court: 'Consumer Forum Delhi', status: 'Order Reserved', nextHearingDate: '2024-09-01', category: 'Consumer', priority: 'Medium' },
  { _id: '6', caseNumber: 'LAB/2024/987', title: 'Labour Dispute — Factory Workers', court: 'Labour Court Chennai', status: 'Mediation Ordered', nextHearingDate: '2024-09-05', category: 'Labour', priority: 'High' },
];

const statusColors: Record<string, string> = {
  'Hearing Scheduled': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Under Review': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Arguments Heard': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Awaiting Documents': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'Order Reserved': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Mediation Ordered': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-500/10 text-red-400 border-red-500/30',
  Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
};

const types = ['All', 'Civil', 'Criminal', 'Writ Petition', 'Family', 'Consumer', 'Labour'];

export default function JudgeCasesPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = cases.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.caseNumber.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filter === 'All' || c.category === filter);
  });

  const totalCases = cases.length;
  const highPriority = cases.filter((c) => c.priority === 'High').length;
  const upcoming = cases.filter((c) => c.nextHearingDate).length;

  return (
    <div className="p-6 lg:p-10 pt-24 max-w-6xl mx-auto space-y-8 min-h-screen font-sans">
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-amber-500/20 pb-6"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Gavel size={13} /> Judicial Chambers & Docket
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
            Assigned Bench Matters
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">Formal judicial cause list and bench records</p>
        </div>
        
        {/* Responsible AI Notice */}
        <div className="bg-amber-500/[0.06] border border-amber-500/30 rounded-2xl p-3.5 flex items-start gap-3 max-w-sm backdrop-blur-xl shadow-lg">
          <Shield size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-amber-200/90 leading-relaxed font-light">
            AI provides judicial assistance for precedent discovery. Judicial pronouncements require human verification.
          </p>
        </div>
      </motion.div>

      {/* Stats Cards (Style G Courtroom Cards) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-5"
      >
        <TiltCard maxTilt={5} className="card-metallic-courtroom p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Scale size={48} className="text-gold-400" />
          </div>
          <p className="text-3xl font-serif font-bold text-white mb-1 tracking-tight">{totalCases}</p>
          <p className="text-[10px] text-gold-400 uppercase tracking-widest font-bold">Total Docket Cases</p>
        </TiltCard>

        <TiltCard maxTilt={5} className="card-metallic-courtroom p-6 rounded-2xl relative overflow-hidden group border-red-500/30">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Clock size={48} className="text-red-400" />
          </div>
          <p className="text-3xl font-serif font-bold text-white mb-1 tracking-tight">{highPriority}</p>
          <p className="text-[10px] text-red-400 uppercase tracking-widest font-bold">Urgent Priority</p>
        </TiltCard>

        <TiltCard maxTilt={5} className="card-metallic-courtroom p-6 rounded-2xl relative overflow-hidden group border-blue-500/30">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Calendar size={48} className="text-blue-400" />
          </div>
          <p className="text-3xl font-serif font-bold text-white mb-1 tracking-tight">{upcoming}</p>
          <p className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">Hearings Scheduled</p>
        </TiltCard>
      </motion.div>

      {/* Filter / Search Bar */}
      <div className="card-glass-3d p-3 rounded-2xl flex flex-col md:flex-row gap-3 shadow-lg">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search docket by number or title..."
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gold-500/50 transition-all shadow-inner"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap px-1">
          <Filter size={13} className="text-gray-500 mr-1" />
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === t
                  ? 'bg-amber-500 text-graphite-950 font-bold shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                  : 'bg-white/[0.02] text-gray-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Cases List */}
      <div className="space-y-4">
        {filtered.map((c, i) => (
          <motion.div 
            key={c._id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 + i * 0.04 }}
          >
            <TiltCard maxTilt={3} className="card-metallic-courtroom p-5 sm:p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap mb-2">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">{c.caseNumber}</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${priorityColors[c.priority]}`}>
                    {c.priority} Priority
                  </span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[c.status]}`}>
                    {c.status}
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                  {c.title}
                </h3>

                <div className="mt-2.5 flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Gavel size={12} className="text-amber-500" />
                    <span>{c.court}</span>
                  </span>
                  <span className="w-1 h-1 rounded-full bg-gray-600" />
                  <span className="text-gray-300 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]">{c.category}</span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end justify-between gap-3 flex-shrink-0 bg-black/40 p-3 rounded-xl border border-amber-900/20">
                <div className="sm:text-right">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-semibold mb-0.5">Bench Hearing</span>
                  {c.nextHearingDate ? (
                    <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold sm:justify-end">
                      <Calendar size={12} />
                      <span>{new Date(c.nextHearingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-500 italic">No hearing set</span>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="card-glass-3d text-center py-16 rounded-3xl">
            <Gavel size={40} className="text-gray-600 mx-auto mb-3 opacity-50" />
            <p className="text-sm text-gray-400">No cases found on the docket</p>
          </div>
        )}
      </div>
    </div>
  );
}
