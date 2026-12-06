import { useState, useEffect } from 'react';
import { Search, Filter, FilePlus, Calendar, Loader2, Folder, FolderOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { caseFilingService } from '../services/caseFilingService';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

interface MyCaseItem {
  _id: string;
  caseNumber?: string;
  title: string;
  court?: string;
  status: string;
  nextHearingDate: string | null;
  category: string;
}

const mockCases: MyCaseItem[] = [
  { _id: '1', caseNumber: 'CIV/2024/1234', title: 'Property Boundary Dispute', court: 'Delhi District Court', status: 'Pending', nextHearingDate: '2024-08-15', category: 'Civil' },
  { _id: '2', caseNumber: 'CON/2024/567', title: 'Consumer Complaint — Defective Product', court: 'Consumer Forum Delhi', status: 'Under Review', nextHearingDate: '2024-08-22', category: 'Consumer' },
  { _id: '3', caseNumber: 'RTI/2024/890', title: 'RTI Application — Municipality', court: 'Information Commission', status: 'Resolved', nextHearingDate: null, category: 'RTI' },
  { _id: '4', caseNumber: 'LAB/2024/321', title: 'Wrongful Termination Claim', court: 'Labour Court Delhi', status: 'Hearing Scheduled', nextHearingDate: '2024-09-01', category: 'Labour' },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Under Review': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Resolved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Hearing Scheduled': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Dismissed: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const statuses = ['All', 'Pending', 'Under Review', 'Hearing Scheduled', 'Resolved'];

export default function MyCasesPage() {
  const navigate = useNavigate();
  const [cases, setCases] = useState<MyCaseItem[]>(mockCases);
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
      (c.caseNumber || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || c.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 lg:p-10 pt-24 max-w-6xl mx-auto space-y-8 min-h-screen font-sans">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
            <FolderOpen size={13} /> Litigant Case Room
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
            My Case Files
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">{cases.length} active matter{cases.length !== 1 ? 's' : ''} on record</p>
        </div>
        <button 
          onClick={() => navigate('/case-filing')} 
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95"
        >
          <FilePlus size={15} /> File New Case
        </button>
      </motion.div>

      {/* Filter / Search Bar */}
      <div className="card-glass-3d p-3 rounded-2xl flex flex-col sm:flex-row gap-3 shadow-lg">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by case number or title..."
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-all shadow-inner"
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
                  ? 'bg-blue-500 text-white shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                  : 'bg-white/[0.02] text-gray-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={28} className="animate-spin text-blue-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((c, i) => (
            <motion.div 
              key={c._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
            >
              <TiltCard maxTilt={4} className="card-case-file p-6 rounded-3xl shadow-xl flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
                      {c.caseNumber || 'Draft File'}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[c.status] || statusColors['Pending']}`}>
                      {c.status}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-white mb-2 leading-snug line-clamp-2">
                    {c.title}
                  </h3>

                  <p className="text-xs text-gray-400 font-light mb-4">{c.category || 'Civil Law'}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] text-xs">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-semibold">Forum</span>
                    <span className="text-gray-300 font-medium">{c.court}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-semibold">Next Date</span>
                    {c.nextHearingDate ? (
                      <div className="flex items-center gap-1 text-gold-400 font-medium">
                        <Calendar size={12} />
                        <span>{new Date(c.nextHearingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                    ) : (
                      <span className="text-gray-500 italic">Unscheduled</span>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full card-glass-3d text-center py-16 rounded-3xl">
              <Folder size={40} className="text-gray-600 mx-auto mb-3 opacity-50" />
              <p className="text-sm text-gray-300 font-medium">No matching case files found</p>
              <button
                onClick={() => navigate('/case-filing')}
                className="mt-4 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
              >
                <FilePlus size={14} /> File Your First Case
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
