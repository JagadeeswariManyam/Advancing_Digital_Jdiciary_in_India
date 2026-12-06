import { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Scale, LayoutDashboard, MessageSquare, FileText, Search, BookOpen,
  Mic, Info, LogIn, Menu, X, ChevronDown, Bell, User, FilePlus,
  Briefcase, HelpCircle, Settings, LogOut, Gavel, Brain, Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { notificationService, type Notification } from '../services/notificationService';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Role-specific nav definitions ───────────────────────────────────────────

const citizenNav = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/chatbot',     icon: MessageSquare,   label: 'AI Chatbot' },
  { to: '/case-filing', icon: FilePlus,        label: 'Case Filing' },
  { to: '/search',      icon: Search,          label: 'Case Search' },
  { to: '/documents',   icon: Briefcase,       label: 'Documents' },
  { to: '/knowledge',   icon: BookOpen,        label: 'Knowledge Base' },
  { to: '/research',    icon: Brain,           label: 'Legal Research' },
  { to: '/summarizer',  icon: FileText,        label: 'Summarizer' },
  { to: '/voice',       icon: Mic,             label: 'Voice Assistant' },
  { to: '/about',       icon: Info,            label: 'About' },
];

const lawyerNav = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/chatbot',     icon: MessageSquare,   label: 'AI Chatbot' },
  { to: '/case-filing', icon: FilePlus,        label: 'Case Filing' },
  { to: '/documents',   icon: Briefcase,       label: 'Documents' },
  { to: '/knowledge',   icon: BookOpen,        label: 'Knowledge Base' },
  { to: '/search',      icon: Search,          label: 'Case Search' },
  { to: '/research',    icon: Brain,           label: 'Legal Research' },
  { to: '/summarizer',  icon: FileText,        label: 'Summarizer' },
  { to: '/voice',       icon: Mic,             label: 'Voice Assistant' },
  { to: '/about',       icon: Info,            label: 'About' },
];

const judgeNav = [
  { to: '/dashboard',            icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/judge/assigned-cases', icon: Scale,           label: 'Assigned Cases' },
  { to: '/judge/pending',        icon: Clock,           label: 'Pending Judgments' },
  { to: '/judge/ai-summaries',   icon: Brain,           label: 'AI Summaries' },
  { to: '/research',             icon: Brain,           label: 'Legal Research' },
  { to: '/knowledge',            icon: BookOpen,        label: 'Knowledge Base' },
  { to: '/search',               icon: Search,          label: 'Case Search' },
  { to: '/voice',                icon: Mic,             label: 'Voice Assistant' },
  { to: '/notifications',        icon: Bell,            label: 'Notifications' },
  { to: '/about',                icon: Info,            label: 'About' },
];

// ─── Role-specific dropdown routes ───────────────────────────────────────────

function getMyCasesRoute(role: string) {
  if (role === 'Lawyer') return '/lawyer/cases';
  if (role === 'Judge')  return '/judge/cases';
  return '/my-cases';
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [scrolled, setScrolled]       = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen]     = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const isHome    = location.pathname === '/';

  const userMenuRef = useRef<HTMLDivElement>(null);
  const notifRef    = useRef<HTMLDivElement>(null);

  // scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // load notifications
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const res = await notificationService.getNotifications(false);
        setNotifications(res.notifications || []);
        setUnreadCount(res.unreadCount || 0);
      } catch {
        // silent
      }
    })();
  }, [user]);

  const markRead = async (id: string) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) => prev.map((n) => n._id === id ? { ...n, isRead: true } : n));
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch { /* silent */ }
  };

  const markAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch { /* silent */ }
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    navigate('/');
  };

  const goTo = (path: string) => { setUserMenuOpen(false); navigate(path); };

  // pick nav items based on role
  const role = user?.role || 'Citizen';
  const navItems =
    role === 'Judge'  ? judgeNav :
    role === 'Lawyer' ? lawyerNav :
    citizenNav;

  const myCasesRoute = getMyCasesRoute(role);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-medium transition-all duration-300 overflow-hidden group ${
      isActive
        ? 'text-white bg-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] border border-white/[0.05]'
        : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
      isActive 
        ? 'text-white bg-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] border-l-2 border-gold-400' 
        : 'text-gray-400 hover:text-white hover:bg-white/[0.04] border-l-2 border-transparent'
    }`;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled || !isHome
            ? 'bg-graphite-950/80 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)]'
            : 'bg-graphite-950/50 backdrop-blur-xl border-b border-white/[0.04]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-3 group perspective-1000">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.3)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all duration-500 group-hover:rotate-y-12 group-hover:scale-105">
                <Scale size={20} className="text-graphite-950 drop-shadow-md" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500 leading-tight drop-shadow-sm">Advancing Digital Judiciary</h1>
                <p className="text-[9px] text-gray-400 font-medium tracking-[0.2em] uppercase">Indian E-Courts Platform</p>
              </div>
            </NavLink>

            {/* Desktop nav */}
            <div className="hidden xl:flex items-center gap-1.5">
              {navItems.map(({ to, icon: Icon, label }) => (
                <NavLink key={to} to={to} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div 
                          layoutId="activeNavDesktop"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-gold-400 rounded-r-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      <Icon size={14} className={isActive ? "text-gold-400" : "group-hover:scale-110 transition-transform duration-300"} />
                      <span>{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  {/* Bell */}
                  <div className="relative" ref={notifRef}>
                    <button
                      onClick={() => { setNotifOpen(!notifOpen); setUserMenuOpen(false); }}
                      className="relative p-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    >
                      <Bell size={18} className={notifOpen ? 'text-gold-400' : ''} />
                      {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500/90 backdrop-blur-md text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(239,68,68,0.5)] border border-red-400/30">
                          {unreadCount}
                        </span>
                      )}
                    </button>

                    <AnimatePresence>
                      {notifOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 mt-3 w-80 bg-graphite-900/95 backdrop-blur-2xl border border-white/[0.08] rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] z-50 overflow-hidden"
                        >
                          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.06] bg-white/[0.02]">
                            <span className="text-sm font-semibold text-white">Notifications</span>
                            <div className="flex items-center gap-3">
                              <button onClick={markAllRead} className="text-xs text-gold-400 hover:text-gold-300 transition-colors">
                                Mark all read
                              </button>
                              <button
                                onClick={() => { setNotifOpen(false); navigate('/notifications'); }}
                                className="text-xs text-gray-400 hover:text-white transition-colors"
                              >
                                View all
                              </button>
                            </div>
                          </div>
                          <div className="max-h-[320px] overflow-y-auto custom-scrollbar">
                            {notifications.length === 0 ? (
                              <p className="text-sm text-gray-500 text-center py-8">No new notifications</p>
                            ) : (
                              notifications.map((n) => (
                                <button
                                  key={n._id}
                                  onClick={() => markRead(n._id)}
                                  className={`w-full text-left px-4 py-3.5 border-b border-white/[0.04] hover:bg-white/[0.06] transition-all duration-200 group ${!n.isRead ? 'bg-white/[0.03]' : ''}`}
                                >
                                  <div className="flex items-start gap-3">
                                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 shadow-[0_0_8px_currentColor] ${
                                      n.type === 'success' ? 'bg-emerald-400 text-emerald-400' : n.type === 'warning' ? 'bg-amber-400 text-amber-400' : 'bg-blue-400 text-blue-400'
                                    }`} />
                                    <div>
                                      <p className={`text-xs group-hover:text-white transition-colors ${!n.isRead ? 'text-white font-medium' : 'text-gray-300'}`}>{n.title}</p>
                                      <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">{n.message}</p>
                                      <p className="text-[9px] text-gray-500 mt-1.5 font-medium">{new Date(n.createdAt).toLocaleDateString()}</p>
                                    </div>
                                  </div>
                                </button>
                              ))
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* User menu */}
                  <div className="relative" ref={userMenuRef}>
                    <button
                      onClick={() => { setUserMenuOpen(!userMenuOpen); setNotifOpen(false); }}
                      className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all duration-300 ${
                        userMenuOpen 
                          ? 'bg-white/[0.08] border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]' 
                          : 'bg-white/[0.03] border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.08]'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-graphite-950 font-bold text-xs shadow-inner">
                        {user.name?.charAt(0) || 'U'}
                      </div>
                      <div className="hidden sm:block text-left mr-1">
                        <p className="text-[11px] leading-tight font-medium text-white">{user.name}</p>
                        <p className="text-[9px] text-gray-400 leading-tight capitalize tracking-wider mt-0.5">{user.role}</p>
                      </div>
                      <ChevronDown size={14} className={`text-gray-400 transition-transform duration-300 ${userMenuOpen ? 'rotate-180 text-white' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 mt-3 w-60 bg-graphite-900/95 backdrop-blur-2xl border border-white/[0.08] rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] z-50 overflow-hidden"
                        >
                          {/* Header */}
                          <div className="px-5 py-4 border-b border-white/[0.06] bg-white/[0.02]">
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-graphite-950 font-bold text-lg shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                                {user.name?.charAt(0) || 'U'}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-white font-medium truncate">{user.name}</p>
                                <p className="text-[10px] text-gold-400/80 truncate mt-0.5">{user.email}</p>
                                <p className="text-[9px] text-gray-400 capitalize tracking-wider mt-1">{user.role}</p>
                              </div>
                            </div>
                          </div>

                          {/* Items */}
                          <div className="py-2 px-2 space-y-0.5">
                            <button
                              onClick={() => goTo('/profile')}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all duration-200 group"
                            >
                              <User size={15} className="text-gray-400 group-hover:text-gold-400 transition-colors" /> My Profile
                            </button>
                            <button
                              onClick={() => goTo(myCasesRoute)}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all duration-200 group"
                            >
                              <Gavel size={15} className="text-gray-400 group-hover:text-gold-400 transition-colors" /> My Cases
                            </button>
                            <button
                              onClick={() => goTo('/notifications')}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all duration-200 group"
                            >
                              <Bell size={15} className="text-gray-400 group-hover:text-gold-400 transition-colors" /> Notifications
                              {unreadCount > 0 && (
                                <span className="ml-auto bg-red-500/90 backdrop-blur-sm text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.4)] border border-red-400/20">
                                  {unreadCount}
                                </span>
                              )}
                            </button>
                            <button
                              onClick={() => goTo('/settings')}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all duration-200 group"
                            >
                              <Settings size={15} className="text-gray-400 group-hover:text-gold-400 transition-colors" /> Settings
                            </button>
                            <button
                              onClick={() => goTo('/help')}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all duration-200 group"
                            >
                              <HelpCircle size={15} className="text-gray-400 group-hover:text-gold-400 transition-colors" /> Help
                            </button>
                          </div>

                          <div className="border-t border-white/[0.06] py-2 px-2 mt-1">
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-red-400/90 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group"
                            >
                              <LogOut size={15} className="group-hover:scale-110 transition-transform" /> Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-graphite-950 text-xs font-bold transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] hover:-translate-y-0.5"
                >
                  <LogIn size={15} /> Login
                </button>
              )}

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] text-gray-300 hover:text-white hover:bg-white/[0.08] transition-all duration-300"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 xl:hidden flex flex-col justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-graphite-950/80 backdrop-blur-sm" 
              onClick={() => setMobileOpen(false)} 
            />
            <motion.div 
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-16 left-0 right-0 bg-graphite-900/95 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_20px_40px_rgba(0,0,0,0.5)] max-h-[calc(100vh-4rem)] overflow-y-auto"
            >
              <div className="px-4 py-5 space-y-1.5">
                {navItems.map(({ to, icon: Icon, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={mobileNavLinkClass}
                  >
                    <Icon size={18} className="opacity-80" /> <span>{label}</span>
                  </NavLink>
                ))}
                {user && (
                  <>
                    <div className="border-t border-white/[0.06] pt-3 mt-3 space-y-1.5">
                      <button
                        onClick={() => { setMobileOpen(false); navigate(myCasesRoute); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <Gavel size={18} className="opacity-80" /> My Cases
                      </button>
                      <button
                        onClick={() => { setMobileOpen(false); navigate('/notifications'); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <Bell size={18} className="opacity-80" /> Notifications
                      </button>
                      <button
                        onClick={() => { setMobileOpen(false); navigate('/settings'); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <Settings size={18} className="opacity-80" /> Settings
                      </button>
                      <button
                        onClick={() => { setMobileOpen(false); navigate('/help'); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <HelpCircle size={18} className="opacity-80" /> Help
                      </button>
                    </div>
                    <div className="border-t border-white/[0.06] pt-3 mt-3">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-300"
                      >
                        <LogOut size={18} className="opacity-80" /> Logout
                      </button>
                    </div>
                  </>
                )}
                {!user && (
                  <button
                    onClick={() => { setMobileOpen(false); navigate('/login'); }}
                    className="w-full flex items-center gap-3 px-4 py-3 mt-4 rounded-xl text-sm font-bold text-graphite-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                  >
                    <LogIn size={18} /> Login / Register
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
