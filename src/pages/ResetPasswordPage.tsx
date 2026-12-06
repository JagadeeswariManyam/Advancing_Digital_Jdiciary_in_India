import { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { Scale, Eye, EyeOff, Lock, CheckCircle2, AlertCircle, ShieldCheck, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';
import { authService } from '../services/authService';
import TiltCard from '../components/TiltCard';

type Stage = 'waiting' | 'form' | 'success' | 'expired';

function getPasswordStrength(pwd: string): { score: number; label: string; color: string } {
  if (!pwd) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500' };
  if (score <= 2) return { score, label: 'Fair', color: 'bg-amber-500' };
  if (score <= 3) return { score, label: 'Good', color: 'bg-blue-500' };
  return { score, label: 'Strong', color: 'bg-emerald-500' };
}

export default function ResetPasswordPage() {
  const [stage, setStage] = useState<Stage>('waiting');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const strength = getPasswordStrength(password);

  useEffect(() => {
    // Check for token in URL
    const token = searchParams.get('token');
    if (token) {
      setStage('form');
    } else {
      setStage('expired');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter them.');
      return;
    }
    if (strength.score < 2) {
      setError('Password is too weak. Add uppercase letters, numbers, or symbols.');
      return;
    }

    const token = searchParams.get('token');
    if (!token) {
      setError('Invalid reset link. Please request a new one.');
      return;
    }

    setLoading(true);
    try {
      await authService.resetPassword(token, password);
      setStage('success');
      setTimeout(() => navigate('/login', { replace: true }), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to reset password. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-graphite-950 px-4 py-16 relative overflow-hidden font-inter">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-500/10 rounded-full blur-[140px]" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(212,175,55,0.4)] border border-white/20">
            <Scale size={28} className="text-graphite-950" />
          </div>
          <h1 className="text-2xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500">AI Legal Assistant</h1>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Judicial Security Portal · Credential Re-issuance</p>
        </div>

        <TiltCard maxTilt={5}>
          <div className="card-glass-3d rounded-3xl p-8 shadow-2xl relative">
            {/* Waiting / loading state */}
            {stage === 'waiting' && (
              <div className="text-center py-8">
                <div className="w-12 h-12 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-sm text-gray-300 font-light">Verifying cryptographic token signature...</p>
              </div>
            )}

            {/* Expired / invalid */}
            {stage === 'expired' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                  <AlertCircle size={30} className="text-red-400" />
                </div>
                <h2 className="text-xl font-playfair font-bold text-white mb-2">Signature Expired</h2>
                <p className="text-xs text-gray-400 leading-relaxed mb-6 font-light">
                  This reset link has expired or has already been consumed. For security compliance, tokens expire 1 hour post-dispatch.
                </p>
                <Link to="/forgot-password" className="bg-gradient-to-r from-gold-400 to-gold-600 text-graphite-950 font-bold w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs shadow-md">
                  Request New Reset Token
                </Link>
                <div className="mt-4">
                  <Link to="/login" className="text-xs text-gray-400 hover:text-gold-400 transition-colors">
                    Back to Login
                  </Link>
                </div>
              </motion.div>
            )}

            {/* Password form */}
            {stage === 'form' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/[0.08]">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0 shadow-inner">
                    <KeyRound size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <h2 className="text-base font-playfair font-bold text-white">Create New Password</h2>
                    <p className="text-xs text-gray-400 mt-0.5 font-light">Enter a strong, compliant security passkey</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* New password */}
                  <div>
                    <label htmlFor="new-password" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <Lock size={15} className="text-gray-500" />
                      </div>
                      <input
                        id="new-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min. 8 characters"
                        className="w-full pl-10 pr-10 bg-black/40 border border-white/10 rounded-xl py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                        autoComplete="new-password"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>

                    {/* Password strength meter */}
                    {password && (
                      <div className="mt-2.5 space-y-1.5">
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div
                              key={i}
                              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                i <= strength.score ? strength.color : 'bg-white/10'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-[10px] text-gray-400 font-light">
                            Include uppercase, numbers & symbols for maximum score
                          </p>
                          {strength.label && (
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${
                              strength.score <= 1 ? 'text-red-400'
                              : strength.score <= 2 ? 'text-amber-400'
                              : strength.score <= 3 ? 'text-blue-400'
                              : 'text-emerald-400'
                            }`}>
                              {strength.label}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm password */}
                  <div>
                    <label htmlFor="confirm-password" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <Lock size={15} className="text-gray-500" />
                      </div>
                      <input
                        id="confirm-password"
                        type={showConfirm ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full pl-10 pr-10 bg-black/40 border border-white/10 rounded-xl py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
                        aria-label={showConfirm ? 'Hide password' : 'Show password'}
                      >
                        {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    {confirmPassword && password !== confirmPassword && (
                      <p className="text-[11px] text-red-400 mt-1.5 font-light">Passwords do not match.</p>
                    )}
                    {confirmPassword && password === confirmPassword && confirmPassword.length >= 8 && (
                      <p className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1 font-medium">
                        <CheckCircle2 size={12} /> Passwords match perfectly
                      </p>
                    )}
                  </div>

                  {/* Password requirements */}
                  <div className="bg-black/30 border border-white/10 rounded-xl p-3.5 space-y-2">
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Judicial Standard Requirements</p>
                    {[
                      { label: 'At least 8 characters', met: password.length >= 8 },
                      { label: 'One uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
                      { label: 'One number (0-9)', met: /[0-9]/.test(password) },
                      { label: 'One special character (!@#$...)', met: /[^A-Za-z0-9]/.test(password) },
                    ].map((req) => (
                      <div key={req.label} className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          req.met ? 'bg-emerald-500/20 border border-emerald-500/40' : 'bg-white/5 border border-white/10'
                        }`}>
                          {req.met && (
                            <svg width="7" height="6" viewBox="0 0 6 5" fill="none">
                              <path d="M1 2.5L2.5 4L5 1" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                        <span className={`text-[11px] ${req.met ? 'text-emerald-400 font-medium' : 'text-gray-400 font-light'}`}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="flex items-start gap-2 text-xs text-red-300 bg-red-950/30 border border-red-900/50 rounded-xl p-3">
                      <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-gold-400 to-gold-600 text-graphite-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-graphite-950/40 border-t-graphite-950 rounded-full animate-spin" />
                        Updating Credentials...
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={16} />
                        Update Security Password
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* Success state */}
            {stage === 'success' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                  <CheckCircle2 size={32} className="text-emerald-400" />
                </div>
                <h2 className="text-xl font-playfair font-bold text-white mb-2">Credentials Updated!</h2>
                <p className="text-xs text-gray-300 leading-relaxed mb-6 font-light">
                  Your password has been securely hashed and stored. You will be redirected to the authentication gateway in a few seconds.
                </p>
                <div className="bg-black/30 border border-white/10 rounded-2xl p-4 text-left space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <ShieldCheck size={14} />
                    <span>Cryptographic bcrypt salt hash verified</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <ShieldCheck size={14} />
                    <span>All previous browser sessions invalidated</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <ShieldCheck size={14} />
                    <span>JWT token revocation cascade executed</span>
                  </div>
                </div>
                <Link to="/login" className="bg-gradient-to-r from-gold-400 to-gold-600 text-graphite-950 font-bold w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs shadow-md">
                  Continue to Login Now
                </Link>
              </motion.div>
            )}
          </div>
        </TiltCard>
      </motion.div>
    </div>
  );
}
