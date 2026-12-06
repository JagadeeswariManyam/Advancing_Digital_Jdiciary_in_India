import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff, Scale, AlertCircle, Shield, Lock, Mail, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import Courtroom3DCanvas from '../components/Courtroom3DCanvas';
import TiltCard from '../components/TiltCard';

const REMEMBER_KEY = 'legalai_remember_email';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [authStep, setAuthStep] = useState(0); // 0: Authenticating, 1: Verifying, 2: Connecting
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_KEY);
    if (saved) {
      setEmail(saved);
      setRememberMe(true);
    }
  }, []);

  // Cycle loading status text when loading
  useEffect(() => {
    if (!loading) {
      setAuthStep(0);
      return;
    }
    const interval = setInterval(() => {
      setAuthStep((prev) => (prev + 1) % 3);
    }, 600);
    return () => clearInterval(interval);
  }, [loading]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    if (!password) { setError('Please enter your password.'); return; }

    setLoading(true);
    const { error: err } = await login(email.trim(), password);
    setLoading(false);

    if (err) {
      setError(
        err.toLowerCase().includes('invalid login credentials') || err.toLowerCase().includes('invalid credentials')
          ? 'Invalid email or password. Please check your credentials and try again.'
          : err
      );
      return;
    }

    if (rememberMe) {
      localStorage.setItem(REMEMBER_KEY, email.trim());
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }

    navigate('/dashboard', { replace: true });
  };

  const loadingSteps = ['AUTHENTICATING', 'VERIFYING CREDENTIALS', 'CONNECTING TO E-COURTS'];

  return (
    <div className="min-h-screen flex bg-[#0a0a0f] text-white overflow-hidden font-sans relative">
      {/* Ambient background particles and gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-500/[0.04] rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/[0.04] rounded-full blur-[160px]" />
      </div>

      {/* ── LEFT SIDE: Cinematic 3D Digital Courtroom Visualization ─────── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden border-r border-white/[0.06]">
        {/* Interactive 3D Courtroom Canvas */}
        <Courtroom3DCanvas showScales={true} />

        <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
          {/* 3D Scales Crest */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8 p-6 rounded-3xl bg-gradient-to-br from-white/[0.06] to-black/80 border border-gold-500/30 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(212,175,55,0.2)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Scale size={64} className="text-gold-400 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl lg:text-5xl font-serif font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400 drop-shadow-md"
          >
            Digital Judiciary Platform
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base text-gray-300 font-light leading-relaxed max-w-md"
          >
            Experience the future of legal intelligence with our advanced E-Courts system. Seamlessly access statutory research, case management, and intelligent judicial analysis.
          </motion.p>

          {/* Floating Trust Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-3 mt-10 pt-8 border-t border-white/[0.08]"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-gray-400">
              <Shield size={14} className="text-emerald-400" />
              <span>End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-gray-400">
              <CheckCircle2 size={14} className="text-gold-400" />
              <span>e-Courts Compliant</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── RIGHT SIDE: Premium Login Form ──────────────────────────────── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <TiltCard maxTilt={4} className="card-glass-3d p-8 sm:p-10 border border-white/[0.1] rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
            {/* Top Gilded Accent Line */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500/20 to-black border border-gold-500/30 flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                <Scale size={28} className="text-gold-400" />
              </div>
              <h1 className="text-2xl font-serif font-bold text-white">AI Legal Assistant</h1>
              <p className="text-[10px] tracking-widest uppercase text-gold-400 font-semibold mt-1">Indian E-Courts</p>
            </div>

            {/* Form Title */}
            <div className="mb-8 text-center lg:text-left">
              <h2 className="text-2xl font-serif font-bold text-white mb-2">Welcome Back</h2>
              <p className="text-sm text-gray-400 font-light">Enter your credentials to access your judicial workspace</p>
            </div>

            {/* Security Indicator */}
            <div className="flex items-center gap-3 mb-6 p-3.5 rounded-2xl bg-emerald-500/[0.05] border border-emerald-500/20">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <Shield size={16} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-400">Secure Session Verified</p>
                <p className="text-[10px] text-gray-400">256-bit encrypted authentication tunnel</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-5" noValidate>
              {/* Email Field */}
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors group-focus-within:text-gold-400 text-gray-500">
                    <Mail size={16} />
                  </div>
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all shadow-inner"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="login-password" className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-gold-400/80 hover:text-gold-300 transition-colors"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors group-focus-within:text-gold-400 text-gray-500">
                    <Lock size={16} />
                  </div>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-3 pl-11 pr-11 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all shadow-inner"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex items-center gap-3 cursor-pointer select-none group pt-1">
                <div
                  role="checkbox"
                  aria-checked={rememberMe}
                  onClick={() => setRememberMe((v) => !v)}
                  className={`flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center transition-all cursor-pointer border ${
                    rememberMe
                      ? 'bg-gold-500 border-gold-500 text-graphite-950 font-bold'
                      : 'bg-white/[0.04] border-white/[0.12] group-hover:border-white/30 text-transparent'
                  }`}
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 4.5L3.5 7L9 1" />
                  </svg>
                </div>
                <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors">
                  Remember this device for seamless access
                </span>
              </label>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-start gap-2.5 text-xs text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl p-3.5"
                >
                  <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-red-400" />
                  <span>{error}</span>
                </motion.div>
              )}

              {/* Submit Button & Legal AI Loading Animation */}
              <div className="pt-2">
                {loading ? (
                  /* ── LEGAL-AI LOADING ANIMATION RING ────────────────── */
                  <div className="w-full py-4 px-4 rounded-xl bg-graphite-950/80 border border-gold-500/40 shadow-[0_0_30px_rgba(212,175,55,0.2)] flex flex-col items-center justify-center gap-2">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-gold-500/20" />
                      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold-400 border-r-cyan-400 animate-spin" />
                      <Scale size={18} className="text-gold-400 animate-pulse" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono tracking-widest text-gold-400 font-bold mt-1">
                      <span>{loadingSteps[authStep]}</span>
                      <span className="animate-pulse">...</span>
                    </div>
                    <span className="text-[10px] text-gray-500">Securing Judicial Workspace Session</span>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-graphite-950 font-bold py-3.5 px-4 shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] transition-all duration-300 flex items-center justify-center gap-2 text-sm active:scale-[0.99]"
                  >
                    <LogIn size={16} />
                    <span>Secure Login</span>
                  </button>
                )}
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-white/[0.08] text-center">
              <p className="text-xs text-gray-400">
                Don't have an account?{' '}
                <Link to="/register" className="text-gold-400 hover:text-gold-300 font-semibold transition-colors underline underline-offset-4 decoration-gold-500/30 hover:decoration-gold-400">
                  Register for access
                </Link>
              </p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}
