import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Eye, EyeOff, Scale, AlertCircle, User, Briefcase, Gavel, Mail, Phone, Lock, CheckCircle2, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import Courtroom3DCanvas from '../components/Courtroom3DCanvas';
import TiltCard from '../components/TiltCard';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'Citizen' | 'Lawyer' | 'Judge'>('Citizen');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !phone || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    const { error: err } = await register(email, password, name, role, phone);
    setLoading(false);
    if (err) {
      setError(err);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0a0a0f] text-white overflow-hidden font-sans relative">
      {/* Ambient background particles and gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-600/[0.04] rounded-full blur-[140px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-gold-500/[0.04] rounded-full blur-[160px]" />
      </div>

      {/* ── LEFT SIDE: Cinematic 3D Digital Courtroom & Ecosystem ─────────── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden border-r border-white/[0.06]">
        <Courtroom3DCanvas showScales={true} />

        <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
          {/* Dynamic 3D Role Visual Emblem */}
          <motion.div
            key={role}
            initial={{ scale: 0.85, opacity: 0, rotateY: -15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.5 }}
            className={`mb-8 p-6 rounded-3xl border backdrop-blur-xl shadow-2xl ${
              role === 'Citizen'
                ? 'bg-blue-950/40 border-blue-500/40 shadow-[0_0_50px_rgba(59,130,246,0.3)]'
                : role === 'Lawyer'
                ? 'bg-cyan-950/40 border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.3)]'
                : 'bg-amber-950/40 border-amber-500/40 shadow-[0_0_50px_rgba(245,158,11,0.3)]'
            }`}
          >
            {role === 'Citizen' && <User size={64} className="text-blue-400" />}
            {role === 'Lawyer' && <Briefcase size={64} className="text-cyan-400" />}
            {role === 'Judge' && <Gavel size={64} className="text-amber-400" />}
          </motion.div>

          <h1 className="text-4xl lg:text-5xl font-serif font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400 drop-shadow-md">
            Join the Digital Judiciary
          </h1>

          <p className="text-base text-gray-300 font-light leading-relaxed max-w-md">
            {role === 'Citizen' && 'Access simplified legal assistance, track active case updates, and consult the AI legal assistant in your preferred language.'}
            {role === 'Lawyer' && 'Harness instant case law retrieval, legal draft generation, precedent citation checks, and multi-court research.'}
            {role === 'Judge' && 'Access structured cause lists, precedent analytics, draft judgment summaries, and formal judicial workspace tools.'}
          </p>

          {/* Role Features List */}
          <div className="mt-8 space-y-2 text-xs text-gray-400 text-left w-full max-w-xs p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            {role === 'Citizen' && (
              <>
                <div className="flex items-center gap-2 text-blue-300"><CheckCircle2 size={14} className="text-blue-400" /> Citizen Rights & Legal Awareness</div>
                <div className="flex items-center gap-2 text-blue-300"><CheckCircle2 size={14} className="text-blue-400" /> Real-time E-Court Case Status</div>
                <div className="flex items-center gap-2 text-blue-300"><CheckCircle2 size={14} className="text-blue-400" /> Multilingual AI Voice Assistant</div>
              </>
            )}
            {role === 'Lawyer' && (
              <>
                <div className="flex items-center gap-2 text-cyan-300"><CheckCircle2 size={14} className="text-cyan-400" /> 1M+ Supreme Court & HC Judgments</div>
                <div className="flex items-center gap-2 text-cyan-300"><CheckCircle2 size={14} className="text-cyan-400" /> Automated Legal Notice Drafting</div>
                <div className="flex items-center gap-2 text-cyan-300"><CheckCircle2 size={14} className="text-cyan-400" /> Statutory Cross-Referencing Engine</div>
              </>
            )}
            {role === 'Judge' && (
              <>
                <div className="flex items-center gap-2 text-amber-300"><CheckCircle2 size={14} className="text-amber-400" /> Daily Cause List & Docket Management</div>
                <div className="flex items-center gap-2 text-amber-300"><CheckCircle2 size={14} className="text-amber-400" /> AI Judgment Summaries & Precedent Maps</div>
                <div className="flex items-center gap-2 text-amber-300"><CheckCircle2 size={14} className="text-amber-400" /> Strict Responsible AI Verification</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── RIGHT SIDE: Premium Registration Form ───────────────────────── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-[520px] my-auto"
        >
          <TiltCard maxTilt={3} className="card-glass-3d p-8 sm:p-10 border border-white/[0.1] rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-2">
                <Scale size={24} className="text-gold-400" />
              </div>
              <h1 className="text-xl font-serif font-bold text-white">AI Legal Assistant</h1>
            </div>

            <div className="mb-7 text-center lg:text-left">
              <h2 className="text-2xl font-serif font-bold text-white mb-1">Create Account</h2>
              <p className="text-xs text-gray-400 font-light">Select your role and complete your official profile</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              {/* ── 3D ROLE SELECTION CARDS (Citizen, Lawyer, Judge) ─────── */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-2.5 uppercase tracking-wider">
                  Select Ecosystem Role
                </label>
                <div className="grid grid-cols-3 gap-3">
                  
                  {/* Citizen Role Card */}
                  <div
                    onClick={() => setRole('Citizen')}
                    className={`cursor-pointer rounded-2xl p-3.5 border transition-all duration-300 relative text-center flex flex-col items-center ${
                      role === 'Citizen'
                        ? 'bg-blue-500/15 border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.35)] -translate-y-1 scale-[1.03]'
                        : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05]'
                    }`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${
                      role === 'Citizen' ? 'bg-blue-500/20 text-blue-300' : 'bg-white/[0.05] text-gray-400'
                    }`}>
                      <User size={18} />
                    </div>
                    <span className="text-xs font-bold text-white">Citizen</span>
                    <span className="text-[9px] text-gray-400 mt-0.5">Legal Access</span>
                    {role === 'Citizen' && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    )}
                  </div>

                  {/* Lawyer Role Card */}
                  <div
                    onClick={() => setRole('Lawyer')}
                    className={`cursor-pointer rounded-2xl p-3.5 border transition-all duration-300 relative text-center flex flex-col items-center ${
                      role === 'Lawyer'
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.35)] -translate-y-1 scale-[1.03]'
                        : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05]'
                    }`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${
                      role === 'Lawyer' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-white/[0.05] text-gray-400'
                    }`}>
                      <Briefcase size={18} />
                    </div>
                    <span className="text-xs font-bold text-white">Lawyer</span>
                    <span className="text-[9px] text-gray-400 mt-0.5">Research Bar</span>
                    {role === 'Lawyer' && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    )}
                  </div>

                  {/* Judge Role Card */}
                  <div
                    onClick={() => setRole('Judge')}
                    className={`cursor-pointer rounded-2xl p-3.5 border transition-all duration-300 relative text-center flex flex-col items-center ${
                      role === 'Judge'
                        ? 'bg-amber-500/15 border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.35)] -translate-y-1 scale-[1.03]'
                        : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05]'
                    }`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${
                      role === 'Judge' ? 'bg-amber-500/20 text-amber-300' : 'bg-white/[0.05] text-gray-400'
                    }`}>
                      <Gavel size={18} />
                    </div>
                    <span className="text-xs font-bold text-white">Judge</span>
                    <span className="text-[9px] text-gray-400 mt-0.5">Judicial Bench</span>
                    {role === 'Judge' && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    )}
                  </div>

                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1.5 uppercase tracking-wider">Full Name</label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-400 transition-colors pointer-events-none">
                    <User size={15} />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Official Name"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>

              {/* Grid: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Email */}
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1.5 uppercase tracking-wider">Email</label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-400 transition-colors pointer-events-none">
                      <Mail size={15} />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1.5 uppercase tracking-wider">Phone</label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-400 transition-colors pointer-events-none">
                      <Phone size={15} />
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Grid: Password & Confirm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Password */}
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1.5 uppercase tracking-wider">Password</label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-400 transition-colors pointer-events-none">
                      <Lock size={15} />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 chars"
                      className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-9 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1.5 uppercase tracking-wider">Confirm</label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-400 transition-colors pointer-events-none">
                      <Shield size={15} />
                    </div>
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-9 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.07] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Error Alert */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-start gap-2 text-xs text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl p-3"
                >
                  <AlertCircle size={15} className="flex-shrink-0 mt-0.5 text-red-400" />
                  <span>{error}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-graphite-950 font-bold py-3.5 px-4 shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] transition-all duration-300 flex items-center justify-center gap-2 text-sm mt-3 active:scale-[0.99]"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-graphite-950/30 border-t-graphite-950 rounded-full animate-spin" />
                    <span>Creating Judicial Profile...</span>
                  </>
                ) : (
                  <>
                    <UserPlus size={16} />
                    <span>Complete Registration</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-white/[0.08] text-center">
              <p className="text-xs text-gray-400">
                Already registered?{' '}
                <Link to="/login" className="text-gold-400 hover:text-gold-300 font-semibold transition-colors underline underline-offset-4 decoration-gold-500/30 hover:decoration-gold-400">
                  Sign in to your account
                </Link>
              </p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}
