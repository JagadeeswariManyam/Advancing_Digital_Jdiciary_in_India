import { useState } from 'react';
import { Clock, Search, Filter, AlertCircle, Calendar, FileText, ChevronRight, Gavel, Flag, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const judgments = [
  {
    id: 'CIV/2023/445', title: 'Property Dispute — Verma Estate', type: 'Civil',
    deadline: '2024-08-10', daysLeft: 3, evidenceComplete: true, hearingsCompleted: 8,
    summary: 'Dispute over ancestral property division among siblings. All arguments concluded.',
    priority: 'Urgent',
  },
  {
    id: 'CRM/2023/789', title: 'State vs. Pandey — Bank Fraud', type: 'Criminal',
    deadline: '2024-08-20', daysLeft: 13, evidenceComplete: true, hearingsCompleted: 12,
    summary: 'Bank fraud case worth ₹2.4 Cr. Prosecution and defense arguments completed.',
    priority: 'High',
  },
  {
    id: 'WP/2024/102', title: 'Environmental Writ — River Pollution', type: 'Writ Petition',
    deadline: '2024-09-01', daysLeft: 25, evidenceComplete: false, hearingsCompleted: 5,
    summary: 'PIL regarding industrial effluent discharge in River Yamuna.',
    priority: 'High',
  },
  {
    id: 'FAM/2023/655', title: 'Custody Battle — Singh Family', type: 'Family',
    deadline: '2024-09-05', daysLeft: 29, evidenceComplete: true, hearingsCompleted: 6,
    summary: 'Child custody and maintenance dispute. Child welfare report submitted.',
    priority: 'Medium',
  },
  {
    id: 'LAB/2024/200', title: 'Wrongful Termination — IT Sector', type: 'Labour',
    deadline: '2024-09-15', daysLeft: 39, evidenceComplete: true, hearingsCompleted: 4,
    summary: 'Employee terminated without due process. Company cites performance grounds.',
    priority: 'Medium',
  },
];

const priorityConfig: Record<string, { badge: string; dot: string; border: string }> = {
  Urgent: { badge: 'bg-red-500/15 text-red-400 border-red-500/30', dot: 'bg-red-500', border: 'border-l-red-500' },
  High:   { badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30', dot: 'bg-amber-500', border: 'border-l-amber-500' },
  Medium: { badge: 'bg-blue-500/15 text-blue-400 border-blue-500/30', dot: 'bg-blue-500', border: 'border-l-blue-500' },
};

const types = ['All', 'Civil', 'Criminal', 'Writ Petition', 'Family', 'Labour'];

export default function PendingJudgmentsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = judgments.filter((j) => {
    const matchSearch =
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.id.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filter === 'All' || j.type === filter);
  });

  const urgentCount = judgments.filter((j) => j.priority === 'Urgent').length;
  const avgDays = Math.round(judgments.reduce((s, j) => s + j.daysLeft, 0) / judgments.length);

  return (
    <div className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-7xl mx-auto space-y-8 min-h-screen">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-6"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale size={13} className="text-gold-400" /> Judicial Deliberation Chamber
          </div>
          <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white flex items-center gap-3">
            <Clock size={32} className="text-gold-400" /> Judgment Queue
          </h1>
          <p className="text-gray-400 text-sm mt-2">Cases concluded with reserved orders awaiting final pronouncement and judicial decree</p>
        </div>
        
        <div className="flex flex-col sm:items-end gap-3">
          {urgentCount > 0 && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(239,68,68,0.2)]">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
              <AlertCircle size={16} className="text-red-400" />
              <span className="text-sm text-red-400 font-semibold tracking-wide">
                {urgentCount} urgent judgment{urgentCount > 1 ? 's' : ''} nearing statutory deadline
              </span>
            </div>
          )}
          <div className="bg-gold-500/5 border border-gold-500/20 rounded-xl p-3 flex items-start gap-2.5 max-w-md backdrop-blur-md shadow-sm">
            <Scale size={15} className="text-gold-400 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-gold-200/80 leading-relaxed font-light">
              <strong className="text-gold-300 font-medium">Judicial Discretion Note:</strong> AI drafting assistance provides advisory legal precedents. Verify statutory citations prior to decree issuance.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats in 3D Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        <TiltCard maxTilt={8}>
          <div className="card-metallic-courtroom p-6 relative overflow-hidden group text-center h-full">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gold-500/5 rounded-full blur-xl pointer-events-none" />
            <p className="text-3xl font-playfair font-bold text-white mb-1">{judgments.length}</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Total Pending</p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={8}>
          <div className="card-glass-3d border-red-500/20 p-6 relative overflow-hidden group text-center h-full">
            <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full blur-xl pointer-events-none" />
            <p className="text-3xl font-playfair font-bold text-red-400 mb-1">{urgentCount}</p>
            <p className="text-xs text-red-400/90 uppercase tracking-widest font-semibold">Urgent Priority</p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={8}>
          <div className="card-glass-3d border-amber-500/20 p-6 relative overflow-hidden group text-center h-full">
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
            <p className="text-3xl font-playfair font-bold text-amber-400 mb-1">
              {judgments.filter((j) => j.priority === 'High').length}
            </p>
            <p className="text-xs text-amber-400/90 uppercase tracking-widest font-semibold">High Priority</p>
          </div>
        </TiltCard>

        <TiltCard maxTilt={8}>
          <div className="card-glass-3d border-blue-500/20 p-6 relative overflow-hidden group text-center h-full">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
            <p className="text-3xl font-playfair font-bold text-blue-400 mb-1">{avgDays}d</p>
            <p className="text-xs text-blue-400/90 uppercase tracking-widest font-semibold">Avg. Days Left</p>
          </div>
        </TiltCard>
      </motion.div>

      {/* Filters */}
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
            placeholder="Search queue by docket ID or title..."
            className="w-full bg-black/30 border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.03] transition-all"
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
                  ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                  : 'bg-white/[0.03] text-gray-400 border border-white/[0.05] hover:bg-white/[0.08] hover:text-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Judgment Cards Stack */}
      <div className="space-y-5">
        {filtered.map((j, i) => {
          const pc = priorityConfig[j.priority] || priorityConfig.Medium;
          const isUrgent = j.daysLeft <= 5;
          return (
            <motion.div
              key={j.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <TiltCard maxTilt={5}>
                <div
                  className={`card-case-file p-6 rounded-2xl cursor-pointer transition-all duration-300 relative border-l-4 ${
                    isUrgent
                      ? 'border-l-red-500 border-red-500/30 bg-red-950/10 hover:border-red-500/60 shadow-[0_4px_24px_rgba(239,68,68,0.1)]'
                      : 'border-l-gold-500/60 border-white/[0.08] hover:border-gold-500/40 shadow-lg'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6 flex-wrap md:flex-nowrap relative z-10">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap mb-3">
                        <span className="text-xs font-mono font-bold text-gold-300 bg-gold-500/15 px-2.5 py-1 rounded-md border border-gold-500/30 shadow-inner">
                          {j.id}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase border ${pc.badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${pc.dot} ${isUrgent ? 'animate-ping' : ''}`} />
                          {j.priority} Priority
                        </span>
                        <span className="text-[10px] font-semibold text-gray-300 bg-white/[0.05] border border-white/[0.1] px-2.5 py-1 rounded-md uppercase tracking-wider">
                          {j.type}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-playfair font-semibold text-gray-100 group-hover:text-gold-300 transition-colors">
                        {j.title}
                      </h3>
                      
                      <div className="mt-3 bg-black/25 border border-white/[0.05] p-3.5 rounded-xl">
                        <p className="text-sm text-gray-300/90 leading-relaxed font-light">{j.summary}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end justify-between gap-4 flex-shrink-0 min-w-[160px] bg-black/30 p-4 rounded-xl border border-white/[0.06]">
                      <div className="text-right w-full">
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold mb-2 w-full justify-center ${
                          isUrgent 
                            ? 'bg-red-500/20 text-red-300 border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.25)]' 
                            : 'bg-white/[0.05] text-gray-200 border border-white/[0.1]'
                        }`}>
                          <Calendar size={13} />
                          <span>{j.daysLeft} days remaining</span>
                        </div>
                      </div>
                      <div className="flex items-center text-xs font-semibold text-gold-400 hover:text-gold-300 transition-colors">
                        Proceed to Draft <ChevronRight size={14} className="ml-1" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Footer status markers */}
                  <div className="flex items-center gap-4 mt-5 pt-4 border-t border-white/[0.06] flex-wrap relative z-10">
                    <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.04]">
                      <Gavel size={14} className="text-gold-400" />
                      <span><strong className="text-white font-semibold">{j.hearingsCompleted}</strong> hearings concluded</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.04]">
                      <FileText size={14} className={j.evidenceComplete ? "text-emerald-400" : "text-amber-400"} />
                      <span>Evidentiary Record: <strong className={j.evidenceComplete ? "text-emerald-400 font-semibold" : "text-amber-400 font-semibold"}>{j.evidenceComplete ? 'Certified Complete' : 'Pending Verification'}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.04]">
                      <Flag size={14} className="text-blue-400" />
                      <span>
                        Pronouncement Deadline:{' '}
                        <strong className="text-white font-semibold">
                          {new Date(j.deadline).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric',
                          })}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="card-glass-3d rounded-2xl text-center py-16"
          >
            <Clock size={48} className="text-white/20 mx-auto mb-4" />
            <p className="text-gray-300 font-medium">No pending judgments found matching the criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
