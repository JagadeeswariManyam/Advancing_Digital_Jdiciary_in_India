import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Scale, MessageSquare, Search, FileText, LayoutDashboard,
  ArrowRight, Shield, BookOpen, Gavel, Landmark, Brain,
  ChevronDown, User, Briefcase, Database, Bot,
  Sparkles, CheckCircle2, Cpu,
  FileCheck2
} from 'lucide-react';
import Courtroom3DCanvas from '../components/Courtroom3DCanvas';
import TiltCard from '../components/TiltCard';
import OrbitingCards from '../components/OrbitingCards';

const features = [
  {
    icon: MessageSquare,
    title: 'Legal Chatbot',
    desc: 'AI-powered assistant for Indian legal queries, case law references, and procedural guidance across all courts.',
    to: '/chatbot',
    badge: 'Real-Time Gemini AI',
    cardStyle: 'card-holographic-ai',
  },
  {
    icon: Search,
    title: 'Case Search',
    desc: 'Search across Indian court databases — Supreme Court, High Courts, and District Courts with real-time status.',
    to: '/search',
    badge: '1M+ Judgments',
    cardStyle: 'card-case-file',
  },
  {
    icon: FileText,
    title: 'Judgment Summarizer',
    desc: 'Upload judgments and get concise, structured summaries with key holdings, reasoning, and citations.',
    to: '/summarizer',
    badge: 'Structured NLP',
    cardStyle: 'card-legal-doc',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboard',
    desc: 'Track case statistics, recent judgments, and legal trends across the Indian E-Courts ecosystem.',
    to: '/dashboard',
    badge: 'National Data Grid',
    cardStyle: 'card-glass-3d',
  },
];

const highlights = [
  { icon: Shield, label: 'Verified Legal Data' },
  { icon: BookOpen, label: '1M+ Judgments Indexed' },
  { icon: Gavel, label: 'All Major Courts' },
  { icon: Landmark, label: 'Constitution Compliant' },
];

const techStack = [
  { icon: Brain, label: 'Large Language Models', desc: 'State-of-the-art neural architecture fine-tuned for jurisprudence' },
  { icon: Bot, label: 'AI Chatbot Engine', desc: 'Conversational legal reasoning with multi-turn statutory context' },
  { icon: FileText, label: 'NLP Summarization', desc: 'Extractive and abstractive synthesis of lengthy judicial pronouncements' },
  { icon: Search, label: 'Semantic Search', desc: 'Vectorized retrieval across Indian penal codes and precedent orders' },
];

const pipelineSteps = [
  { step: '01', icon: User, label: 'User Query', desc: 'Natural language input in English or 22 Indian regional languages', color: 'from-blue-500 to-indigo-600', ringColor: 'border-blue-500/40' },
  { step: '02', icon: Database, label: 'Legal Knowledge Base', desc: 'Parallel statutory lookup across Bare Acts, IPC, CrPC, and Constitution', color: 'from-gold-500 to-amber-600', ringColor: 'border-gold-500/40' },
  { step: '03', icon: FileCheck2, label: 'Context Retrieval', desc: 'Semantic ranking and extraction of binding judicial precedents', color: 'from-cyan-500 to-blue-500', ringColor: 'border-cyan-500/40' },
  { step: '04', icon: Brain, label: 'Gemini AI', desc: 'Multi-modal legal synthesis with citation validation and hallucination checks', color: 'from-emerald-500 to-teal-600', ringColor: 'border-emerald-500/40' },
  { step: '05', icon: LayoutDashboard, label: 'Structured Response', desc: 'Statutory citations, procedural remedies, and PDF exportable summary', color: 'from-purple-500 to-pink-600', ringColor: 'border-purple-500/40' },
];

const knowledgeCategories = [
  { title: 'The Constitution of India', count: '395 Articles, 12 Schedules', icon: Landmark, to: '/knowledge' },
  { title: 'Indian Penal Code & BNS', count: 'Sections & Offences Mapped', icon: Scale, to: '/knowledge' },
  { title: 'Supreme Court Case Law', count: 'Landmark Precedents 1950–Present', icon: Gavel, to: '/search' },
  { title: 'Code of Civil Procedure', count: 'Filing & Appellate Rules', icon: BookOpen, to: '/knowledge' },
  { title: 'Information Technology Act', count: 'Cyber Jurisprudence & E-Evidence', icon: Cpu, to: '/knowledge' },
  { title: 'Consumer & Commercial Law', count: 'Dispute Redressal & Arbitration', icon: Briefcase, to: '/knowledge' },
];

export default function HomePage() {
  const [activePipelineStep, setActivePipelineStep] = useState(0);

  return (
    <div className="bg-[#0a0a0f] min-h-screen text-gray-100 font-sans selection:bg-gold-500/30 overflow-x-hidden relative">
      
      {/* ── 1. CINEMATIC 3D DIGITAL COURTROOM HERO ───────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pt-24 pb-16">
        {/* Interactive 3D Canvas Scene: Modern Courtroom, Pillars, Scales of Justice */}
        <Courtroom3DCanvas showScales={true} />

        {/* Ambient Atmospheric Lighting Beams */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold-500/[0.07] rounded-full blur-[140px]" />
          <div className="absolute top-1/3 -left-32 w-[600px] h-[600px] bg-blue-600/[0.05] rounded-full blur-[150px]" />
          <div className="absolute bottom-10 -right-32 w-[600px] h-[600px] bg-cyan-600/[0.04] rounded-full blur-[150px]" />
          
          {/* Subtle 3D Depth Grid Floor */}
          <div 
            className="absolute inset-x-0 bottom-0 h-96 opacity-15"
            style={{
              backgroundImage: 'linear-gradient(rgba(212,175,55,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.2) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              transform: 'perspective(500px) rotateX(60deg)',
              transformOrigin: 'bottom center'
            }}
          />
        </div>

        {/* Floating 3D Courtroom Badges */}
        <div className="absolute top-28 left-8 sm:left-16 hidden md:block z-10">
          <motion.div
            animate={{ y: [0, -10, 0], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="card-metallic-courtroom p-4 rounded-2xl flex items-center gap-3 backdrop-blur-xl border border-gold-500/20 shadow-2xl"
          >
            <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
              <Landmark size={20} className="text-gold-400" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-gold-400">Judiciary Node</p>
              <p className="text-xs font-semibold text-white">Supreme Court & High Courts</p>
            </div>
          </motion.div>
        </div>

        <div className="absolute top-36 right-8 sm:right-16 hidden md:block z-10">
          <motion.div
            animate={{ y: [0, 12, 0], rotateZ: [1, -1, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="card-holographic-ai p-4 rounded-2xl flex items-center gap-3 backdrop-blur-xl border border-cyan-500/20 shadow-2xl"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
              <Brain size={20} className="text-cyan-400 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">AI Intelligence</p>
              <p className="text-xs font-semibold text-white">Gemini Legal LLM Active</p>
            </div>
          </motion.div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto mt-4">
          
          {/* 3D Scales of Justice Emblem */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateX: 20 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="mb-6 perspective-1000"
          >
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-gold-500/30 via-cyan-500/20 to-gold-500/30 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-graphite-900/90 via-[#151722] to-black/90 border border-gold-500/30 backdrop-blur-2xl flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.15)] transform transition-transform duration-500 group-hover:scale-105 group-hover:rotate-y-12">
                <Scale size={52} className="text-gold-400 drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
              </div>
            </div>
          </motion.div>

          {/* Platform Identity Tag */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-wider uppercase mb-5 backdrop-blur-md shadow-glow-gold"
          >
            <Sparkles size={14} className="animate-spin-slow text-gold-300" />
            <span>ADVANCING DIGITAL JUDICIARY — INDIAN E-COURTS PLATFORM</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold mb-6 tracking-tight leading-[1.1]"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gold-200 to-gold-400 drop-shadow-md">
              Advancing Digital Judiciary
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-4 font-light max-w-3xl"
          >
            Intelligent Legal Assistance for a Digital Judiciary
          </motion.p>
          
          {/* Research Framing Text (Preserved exactly) */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            A Hybrid Framework Leveraging Large Language Models and Conversational Intelligence for E-Court System
          </motion.p>

          {/* Action Portals / CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-14"
          >
            <Link
              to="/chatbot"
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-graphite-950 font-bold transition-all duration-300 flex items-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_45px_rgba(212,175,55,0.6)] hover:-translate-y-1 active:scale-[0.98]"
            >
              <span>Explore Platform</span>
              <ArrowRight size={18} />
            </Link>
            
            <Link
              to="/login"
              className="px-8 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:border-gold-500/40 text-gray-200 hover:text-white transition-all duration-300 font-semibold backdrop-blur-xl hover:-translate-y-1 shadow-glass"
            >
              Login
            </Link>
            
            <Link
              to="/register"
              className="px-8 py-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-500/40 text-gray-300 hover:text-white transition-all duration-300 font-medium backdrop-blur-xl hover:-translate-y-1"
            >
              Register
            </Link>
          </motion.div>

          {/* Key Verification Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl pt-6 border-t border-white/[0.06]"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center justify-center gap-2.5 text-xs text-gray-400 p-2 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <Icon size={16} className="text-gold-400 flex-shrink-0" />
                <span className="font-medium truncate">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 text-gray-500 flex flex-col items-center gap-1 cursor-pointer"
        >
          <span className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold">Scroll to explore</span>
          <ChevronDown size={22} className="text-gold-500/60" />
        </motion.div>
      </section>

      {/* ── 2. ORBITING CARD ECOSYSTEM SECTION ───────────────────────────── */}
      <section className="py-20 px-6 relative border-t border-white/[0.04] bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Integrated Digital Judiciary</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">Unified AI Legal Ecosystem</h2>
            <p className="text-gray-400 text-sm mt-3 max-w-xl mx-auto">
              Every tool works synergistically around the central intelligence engine, delivering instant access to statutes, case files, and court workflows.
            </p>
          </div>

          {/* 3D Orbiting Cards Component */}
          <OrbitingCards />
        </div>
      </section>

      {/* ── 3. ABOUT THIS PROJECT SECTION ─────────────────────────────────── */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <TiltCard maxTilt={5} className="card-glass-3d p-8 md:p-14 border border-white/[0.1] rounded-3xl shadow-2xl">
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-gold-500/20 via-navy-900 to-black border border-gold-500/40 flex items-center justify-center flex-shrink-0 shadow-[0_0_40px_rgba(212,175,55,0.25)]">
                  <Brain size={44} className="text-gold-400" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-2 block">Foundational Architecture</span>
                  <h2 className="text-3xl font-serif font-bold text-white mb-4">About This Project</h2>
                  <p className="text-gray-300 leading-relaxed mb-4 text-base font-light">
                    This research project investigates the application of Large Language Models (LLMs) and AI chatbots within the Indian legal system and E-Courts framework. It explores how natural language processing can assist legal professionals, judges, and citizens in navigating the complexities of Indian jurisprudence — from case law retrieval and statutory interpretation to judgment summarization and procedural guidance.
                  </p>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    The platform integrates with the e-Courts Mission Mode Project, National Judicial Data Grid, and verified legal databases to provide accurate, real-time legal assistance while maintaining the highest standards of data privacy and judicial integrity.
                  </p>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* ── 4. MULTI-STAGE INTELLIGENT PROCESSING PIPELINE ───────────────── */}
      <section className="py-24 px-6 bg-white/[0.01] border-y border-white/[0.04] relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Verifiable Reasoning</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">Intelligent Processing Pipeline</h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
              How your legal queries are securely processed through our multi-stage AI architecture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {pipelineSteps.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                onClick={() => setActivePipelineStep(index)}
                className="cursor-pointer"
              >
                <div className={`p-5 rounded-2xl transition-all duration-300 h-full flex flex-col items-center text-center relative ${
                  activePipelineStep === index
                    ? 'bg-white/[0.08] border-2 ' + step.ringColor + ' shadow-[0_10px_30px_rgba(0,0,0,0.5)] -translate-y-2'
                    : 'bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.12]'
                }`}>
                  <span className="text-[10px] font-mono text-gray-500 font-bold mb-2">PHASE {step.step}</span>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                    <step.icon size={26} />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-2">{step.label}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Pipeline Detail Indicator */}
          <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center text-xs text-gray-400 max-w-2xl mx-auto flex items-center justify-center gap-3">
            <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
            <span>Currently Active Phase: <strong>{pipelineSteps[activePipelineStep].label}</strong> — Grounded on Indian statutes with verifiable citations.</span>
          </div>
        </div>
      </section>

      {/* ── 5. PLATFORM FEATURES (Using Diverse Card Styles) ──────────────── */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Core Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">Platform Features</h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
              Comprehensive AI-powered tools designed specifically for the Indian legal ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 perspective-1000">
            {features.map((feature, index) => (
              <motion.div
                key={feature.to}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <TiltCard maxTilt={6} className={`${feature.cardStyle} h-full group p-8 rounded-3xl flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-gold-400 group-hover:scale-110 group-hover:text-gold-300 transition-all duration-300 shadow-md">
                        <feature.icon size={28} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-gray-300">
                        {feature.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-300 leading-relaxed text-sm font-light mb-8">
                      {feature.desc}
                    </p>
                  </div>

                  <Link
                    to={feature.to}
                    className="flex items-center gap-2 text-gold-400 text-sm font-semibold group-hover:text-gold-300 transition-colors pt-4 border-t border-white/[0.06] mt-auto"
                  >
                    <span>Explore Tool</span>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CONNECTED LEGAL KNOWLEDGE BASE PREVIEW ────────────────────── */}
      <section className="py-24 px-6 bg-gradient-to-b from-transparent via-[#0d0f17] to-transparent border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Statutory Coverage</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">Legal Knowledge Network</h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
              Direct access to canonical legal texts, central acts, and indexed constitutional precedents.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {knowledgeCategories.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link to={item.to} className="block h-full group">
                  <div className="card-legal-doc h-full p-6 rounded-2xl border border-white/[0.08] hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-4 group-hover:scale-110 transition-transform">
                        <item.icon size={20} />
                      </div>
                      <h4 className="text-base font-serif font-bold text-white group-hover:text-gold-300 transition-colors mb-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400 font-light">{item.count}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gold-400/80 group-hover:text-gold-300 mt-5 pt-3 border-t border-white/[0.04]">
                      <span>Browse category</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. TRI-ROLE ECOSYSTEM (Citizen, Lawyer, Judge) ─────────────────── */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Tailored User Workspaces</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-2">Empowering the Ecosystem</h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
              Dedicated interfaces designed specifically for every stakeholder in the justice delivery system.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Citizen Card (Style A / Friendly Access) */}
            <TiltCard maxTilt={8} className="card-glass-3d p-8 rounded-3xl border border-blue-500/20 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <User size={28} />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                  Digital Legal Companion
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">Citizen</h3>
                <p className="text-gray-300 text-sm leading-relaxed font-light mb-6">
                  Simplified legal assistance, rights awareness, multilingual guidance, and easy tracking of court case status without complex legal jargon.
                </p>
              </div>
              <div className="space-y-2 pt-4 border-t border-white/[0.06] text-xs text-gray-400">
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Right to Information guidance</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Real-time court status tracking</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Consumer & civil dispute advice</div>
              </div>
            </TiltCard>

            {/* Lawyer Card (Style D / Legal Research Command Center) */}
            <TiltCard maxTilt={8} className="card-case-file p-8 rounded-3xl border border-cyan-500/30 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                  <Briefcase size={28} />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                  Research Command Center
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">Lawyer</h3>
                <p className="text-gray-300 text-sm leading-relaxed font-light mb-6">
                  Advanced case law research, draft preparation, statutory cross-referencing, client brief management, and rapid judgment summarization.
                </p>
              </div>
              <div className="space-y-2 pt-4 border-t border-white/[0.06] text-xs text-gray-400">
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-cyan-400" /> Precedent citation verification</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-cyan-400" /> Legal notice & petition drafting</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-cyan-400" /> Multi-court cause list tracking</div>
              </div>
            </TiltCard>

            {/* Judge Card (Style G / Metallic Courtroom Workspace) */}
            <TiltCard maxTilt={8} className="card-metallic-courtroom p-8 rounded-3xl border border-amber-500/40 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-6 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
                  <Gavel size={28} />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                  Judicial Decision Workspace
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">Judge</h3>
                <p className="text-gray-300 text-sm leading-relaxed font-light mb-6">
                  Deeper analytical insights, precedent mapping, cause list oversight, and draft judgment analysis while maintaining strict judicial integrity.
                </p>
              </div>
              <div className="space-y-2 pt-4 border-t border-white/[0.06] text-xs text-gray-400">
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-400" /> Precedent conflict identification</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-400" /> Cause list hearing scheduling</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-400" /> Human verification strictly required</div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* ── 8. CORE TECHNOLOGY STACK ─────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white/[0.01] border-y border-white/[0.04]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Technical Foundation</span>
            <h2 className="text-3xl font-serif font-bold text-white mt-2">Core Technology Stack</h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
              Modern AI pipelines grounded on high-trust verification models
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="card-minimal-pro h-full p-6 rounded-2xl flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-gray-300 group-hover:text-gold-400 group-hover:border-gold-500/40 group-hover:scale-110 transition-all duration-300 mb-4 shadow-md">
                    <Icon size={30} />
                  </div>
                  <h4 className="text-base font-semibold text-white mb-2">{label}</h4>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. RESPONSIBLE AI & JUDICIAL INTEGRITY ───────────────────────── */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl bg-amber-500/[0.03] border border-amber-500/20 backdrop-blur-xl flex flex-col sm:flex-row items-center gap-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
              <Shield size={32} />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-white mb-1">Human Verification & Responsible AI</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                The Advancing Digital Judiciary platform operates under strict ethical guidelines. AI assists with statutory discovery, precedent retrieval, and structured formatting, but judicial pronouncements and legal representation remain exclusively the prerogative of qualified legal practitioners and the judiciary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. CALL TO ACTION ───────────────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold-900/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-white">
              Step Into the Future of Law
            </h2>
            <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Access comprehensive Indian legal data and intelligent AI assistance in one unified platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link
                to="/chatbot"
                className="px-9 py-4 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-graphite-950 font-bold transition-all duration-300 flex items-center gap-3 shadow-[0_0_35px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] hover:-translate-y-0.5"
              >
                <span>Enter the Platform</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/search"
                className="px-9 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-white font-semibold transition-all duration-300 backdrop-blur-xl"
              >
                Search Cases
              </Link>
            </div>
            <p className="mt-8 text-xs text-gray-500">
              *By entering the platform, you acknowledge our terms of service and legal disclaimer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 11. FOOTER ───────────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] py-12 bg-black/40">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-gray-400">
            <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
              <Scale size={18} className="text-gold-500" />
            </div>
            <span className="font-serif font-medium text-white text-sm">Advancing Digital Judiciary — Indian E-Courts Platform</span>
          </div>
          <p className="text-xs text-gray-500 text-center md:text-right max-w-md leading-relaxed">
            For legal research purposes only. Not a substitute for professional legal advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
