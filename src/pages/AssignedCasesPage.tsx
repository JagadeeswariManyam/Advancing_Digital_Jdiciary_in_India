import { useState } from 'react';
import { Scale, Search, Filter, Calendar, User, Gavel, FolderOpen, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const cases = [
  { id: 'CIV/2024/1234', title: 'Sharma vs. State of Maharashtra', type: 'Civil', status: 'Hearing Scheduled', petitioner: 'Raj Sharma', respondent: 'State of Maharashtra', nextHearing: '2024-08-15', court: 'Bombay High Court', priority: 'High' },
  { id: 'CRM/2024/567', title: 'State vs. Gupta', type: 'Criminal', status: 'Under Review', petitioner: 'State', respondent: 'Anil Gupta', nextHearing: '2024-08-18', court: 'Delhi District Court', priority: 'Medium' },
  { id: 'WP/2024/890', title: 'RTI Appeal — Ministry of Finance', type: 'Writ Petition', status: 'Arguments Heard', petitioner: 'Citizen Forum', respondent: 'Ministry of Finance', nextHearing: '2024-08-20', court: 'Delhi High Court', priority: 'High' },
  { id: 'FAM/2024/321', title: 'Mehta vs. Mehta (Divorce)', type: 'Family', status: 'Awaiting Documents', petitioner: 'Priya Mehta', respondent: 'Rohit Mehta', nextHearing: '2024-08-22', court: 'Family Court Mumbai', priority: 'Low' },
  { id: 'CON/2024/654', title: 'Consumer Complaint — XYZ Electronics', type: 'Consumer', status: 'Order Reserved', petitioner: 'Kumar Singh', respondent: 'XYZ Electronics', nextHearing: '2024-09-01', court: 'Consumer Forum Delhi', priority: 'Medium' },
  { id: 'LAB/2024/987', title: 'Labour Dispute — Factory Workers', type: 'Labour', status: 'Mediation Ordered', petitioner: 'Workers Union', respondent: 'ABC Textiles Ltd.', nextHearing: '2024-09-05', court: 'Labour Court Chennai', priority: 'High' },
];

const statusColors: Record<string, string> = {
  'Hearing Scheduled': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Under Review': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Arguments Heard': 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  'Awaiting Documents': 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  'Order Reserved': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Mediation Ordered': 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-500/15 text-red-300 border-red-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Low: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

const types = ['All', 'Civil', 'Criminal', 'Writ Petition', 'Family', 'Consumer', 'Labour'];

export default function AssignedCasesPage() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filtered = cases.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'All' || c.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-6xl mx-auto space-y-8 min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale size={13} className="text-gold-400" /> Judicial Docket & Registry
          </div>
          <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white flex items-center gap-3">
            <FolderOpen size={32} className="text-gold-400" /> Court Registry
          </h1>
          <p className="text-gray-400 text-sm mt-1">{cases.length} active assignments currently allocated to your judicial bench</p>
        </div>

        <div className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] px-4 py-2.5 rounded-xl backdrop-blur-md">
          <ShieldCheck size={16} className="text-emerald-400" />
          <span className="text-xs text-gray-300 font-medium">Judicial Allocation Confirmed</span>
        </div>
      </motion.div>

      {/* Filter and Search Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-3 bg-white/[0.02] p-2.5 rounded-2xl border border-white/[0.06] backdrop-blur-xl shadow-lg"
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search docket by case number, parties, or subject..."
            className="w-full bg-black/30 border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.03] transition-all"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap px-2">
          <Filter size={14} className="text-gray-500 flex-shrink-0 mr-1" />
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterType === t
                  ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                  : 'bg-white/[0.03] text-gray-400 border border-white/[0.05] hover:bg-white/[0.08] hover:text-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </motion.div>

      {/* 3D Perspective Timeline */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-gold-500/40 before:via-white/[0.1] before:to-transparent">
        {filtered.map((c, i) => (
          <motion.div 
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          >
            {/* Timeline 3D node */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-9 h-9 rounded-full border-2 border-gold-500/50 bg-graphite-950 text-gold-400 z-10 group-hover:scale-125 group-hover:border-gold-400 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all duration-300">
              <Calendar size={13} className="text-gold-400" />
            </div>

            <div className="w-full ml-16 md:ml-0 md:w-5/12">
              <TiltCard maxTilt={6}>
                <div className="card-timeline p-5 rounded-2xl cursor-pointer hover:border-gold-500/40 transition-all duration-300 relative shadow-xl">
                  <div className="flex flex-col gap-3 relative z-10">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-gold-300 bg-gold-500/15 px-2.5 py-1 rounded-md border border-gold-500/30">
                        {c.id}
                      </span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${priorityColors[c.priority]}`}>
                        {c.priority}
                      </span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium border ${statusColors[c.status]}`}>
                        {c.status}
                      </span>
                    </div>
                    
                    <h3 className="text-base font-playfair font-semibold text-gray-100 group-hover:text-gold-300 transition-colors line-clamp-2">
                      {c.title}
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-3 mt-1 p-3 bg-black/30 rounded-xl border border-white/[0.04]">
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
                          <User size={10} className="text-gold-400" /> Petitioner
                        </span>
                        <span className="text-xs text-gray-200 truncate font-medium">{c.petitioner}</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
                          <Gavel size={10} className="text-gold-400" /> Respondent
                        </span>
                        <span className="text-xs text-gray-200 truncate font-medium">{c.respondent}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-1 pt-3 border-t border-white/[0.06]">
                      <span className="text-xs text-gray-400 font-light">{c.court} · {c.type}</span>
                      <div className="flex items-center gap-1.5 text-xs text-gold-300 font-semibold bg-gold-500/15 px-2.5 py-1 rounded-lg border border-gold-500/20">
                        <Clock size={12} className="text-gold-400" />
                        {new Date(c.nextHearing).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="card-glass-3d rounded-2xl text-center py-16 w-full md:w-2/3 mx-auto relative z-10 backdrop-blur-md"
          >
            <Scale size={48} className="text-white/20 mx-auto mb-4" />
            <p className="text-gray-300 font-medium">No assigned cases found matching criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
