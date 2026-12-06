import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, Mail, ArrowLeft, AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import TiltCard from '../components/TiltCard';

type Stage = 'form' | 'sent';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState<Stage>('form');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your registered email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    const { error: err } = await forgotPassword(email.trim());
    setLoading(false);

    if (err) {
      setStage('sent');
      return;
    }
    setStage('sent');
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
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Judicial Security Portal · Password Recovery</p>
        </div>

        <TiltCard maxTilt={5}>
          <div className="card-glass-3d rounded-3xl p-8 shadow-2xl relative">
            {stage === 'form' ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {/* Header */}
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/[0.08]">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Mail size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <h2 className="text-base font-playfair font-bold text-white">Reset Account Access</h2>
                    <p className="text-xs text-gray-400 mt-0.5 font-light">Enter registered email for secure token dispatch</p>
                  </div>
                </div>

                {/* Workflow steps */}
                <div className="flex items-center gap-0 mb-6">
                  {[
                    { label: 'Enter Email', active: true },
                    { label: 'Verify Link', active: false },
                    { label: 'New Password', active: false },
                  ].map((step, i) => (
                    <div key={i} className="flex items-center flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                          step.active
                            ? 'bg-gold-500 border-gold-400 text-graphite-950 shadow-[0_0_10px_rgba(212,175,55,0.5)]'
                            : 'bg-white/5 border-white/10 text-gray-500'
                        }`}>{i + 1}</div>
                        <span className={`text-[9px] mt-1 font-semibold uppercase tracking-wider ${step.active ? 'text-gold-400' : 'text-gray-600'}`}>
                          {step.label}
                        </span>
                      </div>
                      {i < 2 && <div className="h-px flex-1 bg-white/10 mb-4" />}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label htmlFor="forgot-email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Registered Email Address
                    </label>
                    <input
                      id="forgot-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="advocate@example.com"
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 transition-all"
                      autoComplete="email"
                      autoFocus
                    />
                    <p className="text-[11px] text-gray-400 mt-1.5 font-light">
                      A single-use cryptographic reset link will be dispatched.
                    </p>
                  </div>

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
                        Generating Link...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Dispatch Reset Link
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t border-white/[0.08] text-center">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-gold-400 transition-colors font-medium"
                  >
                    <ArrowLeft size={13} />
                    Back to Login
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 size={32} className="text-emerald-400" />
                  </div>
                  <h2 className="text-xl font-playfair font-bold text-white mb-2">Reset Link Dispatched!</h2>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    If <span className="text-gold-400 font-semibold">{email}</span> matches a verified account, you will receive password recovery instructions momentarily.
                  </p>

                  <div className="mt-6 bg-black/30 border border-white/10 rounded-2xl p-4 text-left space-y-2.5">
                    <p className="text-xs font-semibold text-gray-200 uppercase tracking-wider">Next steps:</p>
                    {[
                      'Check your inbox (and spam/junk folder)',
                      'Click the secure link inside the dispatch',
                      'The cryptographic link expires in 60 minutes',
                      'Provide a new robust password (min. 8 characters)',
                      'Sign in with updated credentials',
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[9px] font-bold text-gold-400">{i + 1}</span>
                        </div>
                        <span className="text-xs text-gray-300 font-light">{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 mt-6">
                    <button
                      onClick={() => { setStage('form'); setEmail(''); }}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs py-2.5 rounded-xl font-medium cursor-pointer transition-colors"
                    >
                      Try Different Email
                    </button>
                    <Link to="/login" className="bg-gradient-to-r from-gold-400 to-gold-600 text-graphite-950 font-bold text-xs py-3 rounded-xl text-center shadow-md">
                      Return to Secure Login
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </TiltCard>

        <p className="text-center text-[10px] text-gray-500 mt-5 uppercase tracking-wider font-semibold">
          Reset tokens expire in 1 hour · Secured by JWT Cryptographic Authentication
        </p>
      </motion.div>
    </div>
  );
}
