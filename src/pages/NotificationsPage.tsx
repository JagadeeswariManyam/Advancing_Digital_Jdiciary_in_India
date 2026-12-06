import { useState } from 'react';
import { Bell, Check, Search, CheckCheck, Clock, FileText, Scale, Gavel, AlertCircle, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category: string;
  time: string;
  isRead: boolean;
}

const mockNotifications: Notification[] = [
  { id: '1', title: 'New Case Assigned', message: 'Case No. CIV/2024/1234 has been assigned to your court for hearing.', type: 'info', category: 'Case', time: '5 minutes ago', isRead: false },
  { id: '2', title: 'Upcoming Hearing', message: 'Hearing scheduled for W.P.(C) 5678/2024 tomorrow at 10:30 AM.', type: 'warning', category: 'Hearing', time: '2 hours ago', isRead: false },
  { id: '3', title: 'Document Approved', message: 'Your Legal Notice draft has been reviewed and approved.', type: 'success', category: 'Document', time: '1 day ago', isRead: false },
  { id: '4', title: 'Case Status Updated', message: 'Case CIV/2024/891 status changed to "Under Review".', type: 'info', category: 'Case', time: '2 days ago', isRead: true },
  { id: '5', title: 'AI Summary Ready', message: 'Judgment summary for FAO 123/2024 has been generated successfully.', type: 'success', category: 'AI', time: '3 days ago', isRead: true },
  { id: '6', title: 'Evidence Submission Deadline', message: 'Reminder: Evidence for Case No. CRM/2024/456 must be submitted by Friday.', type: 'warning', category: 'Deadline', time: '3 days ago', isRead: false },
  { id: '7', title: 'New Message from Lawyer', message: 'Your lawyer Adv. Sharma has sent a message regarding your pending case.', type: 'info', category: 'Message', time: '4 days ago', isRead: true },
  { id: '8', title: 'System Maintenance', message: 'Scheduled maintenance on Sunday 12:00 AM – 2:00 AM. Save your work.', type: 'warning', category: 'System', time: '5 days ago', isRead: true },
  { id: '9', title: 'Case Filing Confirmed', message: 'Your Consumer Complaint filing has been received and registered.', type: 'success', category: 'Case', time: '1 week ago', isRead: true },
  { id: '10', title: 'RTI Response Received', message: 'A response to your RTI application filed on 01/06/2024 is now available.', type: 'info', category: 'RTI', time: '1 week ago', isRead: true },
];

const typeColors = {
  info: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  error: 'bg-red-500/15 text-red-300 border-red-500/30',
};

const typeDots = {
  info: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]',
  success: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
  warning: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
  error: 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]',
};

const categoryIconMap: Record<string, React.ElementType> = {
  Case: Scale,
  Hearing: Gavel,
  Document: FileText,
  AI: Bell,
  Deadline: Clock,
  Message: Bell,
  System: AlertCircle,
  RTI: FileText,
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const filtered = notifications.filter((n) => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.message.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' || (filter === 'unread' && !n.isRead) || (filter === 'read' && n.isRead);
    return matchSearch && matchFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-4xl mx-auto space-y-8 min-h-screen"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Bell size={13} className="text-gold-400" /> Dispatch Registry
          </div>
          <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white flex items-center gap-3">
            <Bell size={32} className="text-gold-400" /> Notifications
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {unreadCount > 0 ? `${unreadCount} unread judicial notification${unreadCount > 1 ? 's' : ''}` : 'All caught up — no unread alerts'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 hover:text-white py-2.5 px-4 text-xs font-semibold rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <CheckCheck size={15} /> Mark All as Read
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white/[0.02] p-2.5 rounded-2xl border border-white/[0.06] backdrop-blur-xl shadow-lg">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notification dispatches..."
            className="w-full bg-black/30 border border-white/[0.08] rounded-xl pl-11 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gold-500/50 transition-all font-light"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-500 flex-shrink-0 mr-1" />
          {(['all', 'unread', 'read'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                filter === f
                  ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                  : 'bg-white/[0.03] text-gray-400 hover:text-gray-200 border border-white/[0.05]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3.5">
        {filtered.length === 0 && (
          <div className="card-glass-3d rounded-2xl text-center py-16">
            <Bell size={44} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-300 font-medium">No notifications found</p>
            <p className="text-gray-500 text-sm mt-1 font-light">Try adjusting your filter or search query</p>
          </div>
        )}
        {filtered.map((n, index) => {
          const CatIcon = categoryIconMap[n.category] || Bell;
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <TiltCard maxTilt={3}>
                <div
                  className={`card-minimal-pro rounded-2xl p-4.5 transition-all duration-300 ${
                    !n.isRead 
                      ? 'border-white/[0.12] bg-white/[0.04] shadow-lg' 
                      : 'border-white/[0.04] opacity-75'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                      !n.isRead ? 'bg-gold-500/10 border-gold-500/25 text-gold-400' : 'bg-white/5 border-white/5 text-gray-500'
                    }`}>
                      <CatIcon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className={`text-sm font-semibold ${!n.isRead ? 'text-white' : 'text-gray-300'}`}>
                            {n.title}
                          </h3>
                          {!n.isRead && (
                            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${typeDots[n.type]}`} />
                          )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${typeColors[n.type]}`}>
                            {n.category}
                          </span>
                          <span className="text-[10px] text-gray-400 whitespace-nowrap font-light">{n.time}</span>
                        </div>
                      </div>
                      <p className={`text-xs mt-1.5 leading-relaxed font-light ${!n.isRead ? 'text-gray-300' : 'text-gray-500'}`}>
                        {n.message}
                      </p>
                    </div>
                    {!n.isRead && (
                      <button
                        onClick={() => markRead(n.id)}
                        title="Mark as read"
                        className="flex-shrink-0 p-2 rounded-lg bg-white/5 text-gray-400 hover:text-gold-400 hover:bg-white/10 transition-all cursor-pointer"
                      >
                        <Check size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
