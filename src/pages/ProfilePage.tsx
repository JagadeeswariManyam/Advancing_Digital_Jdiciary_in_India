import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail, Phone, MapPin, Shield, Calendar, FileText, MessageSquare,
  Edit2, Check, X, Scale, Loader2, User as UserIcon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { caseFilingService } from '../services/caseFilingService';
import { documentService } from '../services/documentService';
import { chatService } from '../services/chatService';
import TiltCard from '../components/TiltCard';

interface UserCase {
  _id: string;
  caseNumber?: string;
  title: string;
  court?: string;
  status: string;
  nextHearingDate?: string;
  category: string;
}

interface UserDoc {
  _id: string;
  title: string;
  type: string;
  status: string;
  createdAt: string;
}

export default function ProfilePage() {
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cases, setCases] = useState<UserCase[]>([]);
  const [docs, setDocs] = useState<UserDoc[]>([]);
  const [queries, setQueries] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [casesRes, docsRes, sessionsRes] = await Promise.all([
        caseFilingService.getCases().catch(() => ({ cases: [], total: 0 })),
        documentService.getDocuments().catch(() => ({ documents: [], total: 0 })),
        chatService.getSessions().catch(() => ({ sessions: [] }))
      ]);
      setCases(casesRes.cases || []);
      setDocs(docsRes.documents || []);
      setQueries((sessionsRes.sessions || []).length);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setName(user.name);
    setPhone(user.phone || '');
    setAddress(user.address || '');
    loadData();
  }, [user, navigate, loadData]);

  const saveProfile = async () => {
    if (!user) return;
    try {
      await userService.updateProfile({ name, phone, address });
      await refreshProfile();
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  if (!user) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-6xl mx-auto space-y-8 min-h-screen"
    >
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <UserIcon size={13} className="text-gold-400" /> Identity Credentials
        </div>
        <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white">User Profile</h1>
        <p className="text-gray-400 text-sm mt-1">Verified judicial account, authentication parameters, and activity docket</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <TiltCard maxTilt={5}>
            <div className="card-glass-3d rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="text-center mb-6 relative z-10">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 flex items-center justify-center mx-auto mb-4 text-graphite-950 font-bold text-3xl shadow-[0_0_25px_rgba(212,175,55,0.4)] border-2 border-white/20">
                  {user.name.charAt(0)}
                </div>
                {isEditing ? (
                  <div className="space-y-3">
                    <input value={name} onChange={(e) => setName(e.target.value)} className="w-full text-center text-sm bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-gold-500/50" placeholder="Full Name" />
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full text-center text-sm bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-gold-500/50" placeholder="Phone Number" />
                    <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full text-center text-sm bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-gold-500/50" placeholder="Jurisdiction / Address" />
                    <div className="flex gap-2 justify-center pt-2">
                      <button onClick={saveProfile} className="bg-gold-500 text-graphite-950 font-semibold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"><Check size={14} /> Save</button>
                      <button onClick={() => setIsEditing(false)} className="bg-white/10 hover:bg-white/15 text-white py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"><X size={14} /> Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-playfair font-bold text-white">{user.name}</h2>
                    <span className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold bg-gold-500/15 border border-gold-500/30 text-gold-300 uppercase tracking-wider">
                      {user.role}
                    </span>
                    <div className="mt-5 space-y-2.5 text-xs text-gray-300 font-light">
                      <p className="flex items-center justify-center gap-2"><Mail size={14} className="text-gold-400" /> {user.email}</p>
                      <p className="flex items-center justify-center gap-2"><Phone size={14} className="text-gold-400" /> {user.phone || '—'}</p>
                      <p className="flex items-center justify-center gap-2"><MapPin size={14} className="text-gold-400" /> {user.address || '—'}</p>
                      <p className="flex items-center justify-center gap-2"><Calendar size={14} className="text-gold-400" /> Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</p>
                    </div>
                    <button onClick={() => setIsEditing(true)} className="mt-5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 py-2 px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 mx-auto transition-colors cursor-pointer">
                      <Edit2 size={13} /> Edit Profile
                    </button>
                  </>
                )}
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Stats & Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <TiltCard maxTilt={8}>
              <div className="card-glass-3d rounded-2xl p-5 text-center h-full">
                <Scale size={20} className="text-gold-400 mx-auto mb-2" />
                <p className="text-2xl font-playfair font-bold text-white">{cases.length}</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mt-1">My Cases</p>
              </div>
            </TiltCard>
            <TiltCard maxTilt={8}>
              <div className="card-glass-3d rounded-2xl p-5 text-center h-full">
                <FileText size={20} className="text-cyan-400 mx-auto mb-2" />
                <p className="text-2xl font-playfair font-bold text-white">{docs.length}</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mt-1">Documents</p>
              </div>
            </TiltCard>
            <TiltCard maxTilt={8}>
              <div className="card-glass-3d rounded-2xl p-5 text-center h-full">
                <MessageSquare size={20} className="text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-playfair font-bold text-white">{queries}</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mt-1">AI Sessions</p>
              </div>
            </TiltCard>
            <TiltCard maxTilt={8}>
              <div className="card-glass-3d rounded-2xl p-5 text-center h-full">
                <Shield size={20} className="text-emerald-400 mx-auto mb-2" />
                <p className="text-xl font-playfair font-bold text-white truncate">{user.role}</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mt-1">Status</p>
              </div>
            </TiltCard>
          </div>

          {/* Recent Cases */}
          <div className="card-glass-3d rounded-2xl p-6">
            <h3 className="text-base font-playfair font-bold text-white mb-4 flex items-center gap-2">
              <Scale size={18} className="text-gold-400" /> Recent Docket Activity
            </h3>
            {loading ? (
              <div className="flex justify-center py-6"><Loader2 size={22} className="animate-spin text-gold-400" /></div>
            ) : cases.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6 font-light">No cases on record yet. Use Case Filing to create your first submission.</p>
            ) : (
              <div className="space-y-3">
                {cases.slice(0, 5).map((c) => (
                  <div key={c._id} className="flex items-center justify-between p-3.5 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 transition-colors">
                    <div>
                      <p className="text-sm font-semibold text-gray-200">{c.title}</p>
                      <p className="text-xs text-gray-400 font-light mt-0.5">{c.caseNumber || 'Draft Entry'} · {c.court || 'Court Unassigned'}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-semibold border ${c.status === 'Resolved' ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' : 'bg-amber-500/15 border-amber-500/30 text-amber-300'}`}>{c.status}</span>
                      <p className="text-[10px] text-gray-500 mt-1 font-mono">{c.nextHearingDate || '—'}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Documents */}
          <div className="card-glass-3d rounded-2xl p-6">
            <h3 className="text-base font-playfair font-bold text-white mb-4 flex items-center gap-2">
              <FileText size={18} className="text-cyan-400" /> Drafted Documents
            </h3>
            {loading ? (
              <div className="flex justify-center py-6"><Loader2 size={22} className="animate-spin text-gold-400" /></div>
            ) : docs.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6 font-light">No generated legal drafts on record. Use Document Generator to create documents.</p>
            ) : (
              <div className="space-y-3">
                {docs.slice(0, 5).map((d) => (
                  <div key={d._id} className="flex items-center justify-between p-3.5 rounded-xl bg-black/25 hover:bg-black/40 border border-white/5 transition-colors">
                    <div>
                      <p className="text-sm font-semibold text-gray-200">{d.title}</p>
                      <p className="text-xs text-gray-400 font-light mt-0.5">{d.type} · {new Date(d.createdAt).toLocaleDateString('en-IN')}</p>
                    </div>
                    <span className="bg-gold-500/15 text-gold-300 border border-gold-500/30 px-2.5 py-0.5 rounded-md text-[10px] font-semibold">{d.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
