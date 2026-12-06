import { useState } from 'react';
import {
  HelpCircle, ChevronDown, ChevronUp, FilePlus, MessageSquare,
  BookOpen, Mic, Phone, Mail, Send, Check, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const faqs = [
  {
    q: 'What is the AI Legal Assistant?',
    a: 'It is an AI-powered platform that helps citizens, lawyers, and judges navigate the Indian legal system. It uses Google Gemini AI to answer legal questions, summarize judgments, and assist in case filing.',
  },
  {
    q: 'Is the AI advice legally binding?',
    a: 'No. The AI provides general legal information and guidance only. It is not a substitute for professional legal advice from a qualified advocate. Always consult a licensed lawyer for serious legal matters.',
  },
  {
    q: 'Which courts and jurisdictions are covered?',
    a: 'The platform covers the Supreme Court of India, High Courts, District Courts, Consumer Forums, and various tribunals operating under the Indian E-Courts framework.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. All data is encrypted at rest and in transit. We comply with Indian data protection regulations and do not share your information with third parties without consent.',
  },
  {
    q: 'Can I use this in regional languages?',
    a: 'Yes. The platform supports 10+ Indian languages including Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, and Malayalam.',
  },
  {
    q: 'How do I reset my password?',
    a: 'Click the "Forgot Password" link on the login page. Enter your registered email address and you will receive a password reset link within a few minutes.',
  },
];

const guides = [
  {
    icon: FilePlus,
    title: 'How to File a Case',
    steps: [
      'Navigate to Case Filing from the sidebar.',
      'Select the type of case (Criminal, Civil, Consumer, etc.).',
      'Fill in the petitioner and respondent details.',
      'Describe the matter and attach supporting documents.',
      'Review the AI-generated draft and submit.',
    ],
  },
  {
    icon: MessageSquare,
    title: 'How AI Chatbot Works',
    steps: [
      'Click AI Chatbot in the navigation menu.',
      'Type your legal question in plain language or Hindi.',
      'Gemini AI processes your query against Indian law databases.',
      'Receive a detailed, citation-supported answer.',
      'Follow up with additional questions in the same session.',
    ],
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base Guide',
    steps: [
      'Navigate to Knowledge Base from the menu.',
      'Browse or search by category (Acts, Articles, IPC, CrPC, etc.).',
      'Click on any entry to read the full legal text.',
      'Use the AI Summary feature to get simplified explanations.',
      'Bookmark important entries for quick reference.',
    ],
  },
  {
    icon: Mic,
    title: 'Voice Assistant Guide',
    steps: [
      'Go to Voice Assistant from the navigation.',
      'Click the microphone button and allow browser access.',
      'Speak your legal question clearly in English or Hindi.',
      'The AI will transcribe and answer your query.',
      'View the text response and listen to the AI voice reply.',
    ],
  },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase()),
  );

  const submitFeedback = () => {
    if (!feedbackName || !feedbackEmail || !feedbackMessage) return;
    setFeedbackSent(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-5xl mx-auto space-y-12 min-h-screen"
    >
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <HelpCircle size={13} className="text-gold-400" /> Judicial Support & Knowledge Repository
        </div>
        <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white flex items-center gap-3">
          <HelpCircle size={32} className="text-gold-400" /> Help Center
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Comprehensive operational walkthroughs, judicial FAQs, and dedicated support channels
        </p>
      </div>

      {/* FAQ */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-playfair font-bold text-white flex items-center gap-2">
            <HelpCircle size={18} className="text-gold-400" /> Frequently Asked Questions
          </h2>
          <div className="relative">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search legal queries & FAQs..."
              className="bg-black/30 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 w-72"
            />
          </div>
        </div>
        <div className="space-y-3">
          {filteredFaqs.map((faq, i) => (
            <div 
              key={i} 
              className="card-glass-3d rounded-2xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="text-sm font-semibold text-gray-200">{faq.q}</span>
                {openFaq === i ? (
                  <ChevronUp size={16} className="text-gold-400 flex-shrink-0" />
                ) : (
                  <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-5 pt-1 border-t border-white/[0.06] bg-black/20"
                  >
                    <p className="text-sm text-gray-300/90 leading-relaxed font-light">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {filteredFaqs.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-8 font-light">No matching FAQs found.</p>
          )}
        </div>
      </section>

      {/* Guides in 3D Cards */}
      <section className="space-y-4">
        <h2 className="text-xl font-playfair font-bold text-white">Step-by-Step Guides</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {guides.map((guide, i) => (
            <TiltCard key={i} maxTilt={6}>
              <div className="card-glass-3d rounded-2xl p-6 space-y-4 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center shadow-inner">
                      <guide.icon size={18} className="text-gold-400" />
                    </div>
                    <h3 className="text-base font-playfair font-bold text-white">{guide.title}</h3>
                  </div>
                  <ol className="space-y-2.5">
                    {guide.steps.map((step, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-xs text-gray-300 font-light leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-[10px] font-bold text-gold-400 flex-shrink-0 mt-0.5">
                          {j + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Contact Support */}
      <section className="space-y-4">
        <h2 className="text-xl font-playfair font-bold text-white">Judicial Helpdesk & Contact Channels</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <TiltCard maxTilt={5}>
            <div className="card-glass-3d rounded-2xl p-6 flex items-center gap-4 hover:border-gold-500/40 transition-all group h-full">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shadow-inner">
                <Mail size={20} className="text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-200 group-hover:text-gold-300 transition-colors">
                  Official Registry Email
                </p>
                <p className="text-xs text-gray-400 mt-0.5 font-light">support@ailegalassistant.in</p>
                <p className="text-[10px] text-gold-400 mt-1 font-semibold uppercase tracking-wider">Average Dispatch: Under 24h</p>
              </div>
            </div>
          </TiltCard>

          <TiltCard maxTilt={5}>
            <div className="card-glass-3d rounded-2xl p-6 flex items-center gap-4 hover:border-emerald-500/40 transition-all group h-full">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-inner">
                <Phone size={20} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-200 group-hover:text-emerald-300 transition-colors">
                  Citizen Support Helpline
                </p>
                <p className="text-xs text-gray-400 mt-0.5 font-light">1800-XXX-XXXX (Toll Free)</p>
                <p className="text-[10px] text-emerald-400 mt-1 font-semibold uppercase tracking-wider">Mon – Sat, 9:00 AM – 6:00 PM IST</p>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Feedback */}
      <section className="space-y-4">
        <h2 className="text-xl font-playfair font-bold text-white flex items-center gap-2">
          <Send size={18} className="text-gold-400" /> Transmit User Feedback
        </h2>
        {feedbackSent ? (
          <div className="card-glass-3d rounded-2xl p-10 text-center border-emerald-500/30">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <Check size={28} className="text-emerald-400" />
            </div>
            <p className="text-white font-bold text-lg font-playfair">Thank you for your feedback!</p>
            <p className="text-gray-400 text-sm mt-1 font-light">Your remarks have been logged for court technical administrative review.</p>
          </div>
        ) : (
          <div className="card-glass-3d rounded-2xl p-6 md:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                <input
                  value={feedbackName}
                  onChange={(e) => setFeedbackName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                <input
                  value={feedbackEmail}
                  onChange={(e) => setFeedbackEmail(e.target.value)}
                  type="email"
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold-500/50"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</label>
              <textarea
                value={feedbackMessage}
                onChange={(e) => setFeedbackMessage(e.target.value)}
                rows={4}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white resize-none focus:outline-none focus:border-gold-500/50"
                placeholder="Describe your issue, feature recommendation, or observation..."
              />
            </div>
            <button
              onClick={submitFeedback}
              disabled={!feedbackName || !feedbackEmail || !feedbackMessage}
              className="bg-gradient-to-r from-gold-400 to-gold-600 text-graphite-950 font-bold px-6 py-3 rounded-xl flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all cursor-pointer"
            >
              <Send size={15} /> Submit Feedback
            </button>
          </div>
        )}
      </section>
    </motion.div>
  );
}
