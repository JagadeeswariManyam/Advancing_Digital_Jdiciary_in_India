import {
  Scale, Shield, BookOpen, Users, Mail, ExternalLink, Code2,
  Database, Server, Brain, Target, Eye, Lightbulb, FileCode2, Search, Cpu,
  Award, Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const objectives = [
  {
    icon: Target,
    title: "Primary Objective",
    desc: "Develop an AI-powered Legal Assistant using Large Language Models, Conversational AI, Retrieval-Augmented Generation (RAG), and Semantic Search to support the Indian Digital Judiciary.",
  },
  {
    icon: Eye,
    title: "Project Scope",
    desc: "Provide intelligent legal research, judgment summarization, case search, multilingual legal assistance, document generation, and judicial analytics for Citizens, Lawyers, Judges, and Administrators.",
  },
  {
    icon: Lightbulb,
    title: "Expected Outcome",
    desc: "Improve access to justice, reduce legal research time, and demonstrate the practical application of Generative AI in the Indian E-Court ecosystem.",
  },
];

const techStack = [
  {
    icon: Code2,
    title: "React + TypeScript",
    desc: "Modern component-based frontend developed using React and TypeScript for building scalable, secure, and responsive legal web applications.",
  },
  {
    icon: FileCode2,
    title: "Tailwind CSS + Vite",
    desc: "Professional dark-themed responsive UI built with Tailwind CSS and Vite for high performance, fast development, and optimized production builds.",
  },
  {
    icon: Server,
    title: "Node.js + Express.js",
    desc: "Robust RESTful backend architecture handling authentication, legal research, AI services, case management, document generation, and business logic.",
  },
  {
    icon: Database,
    title: "MongoDB Atlas",
    desc: "Cloud-hosted NoSQL database storing users, legal documents, case records, knowledge base, AI logs, and optimized indexes for enterprise-scale retrieval.",
  },
  {
    icon: Shield,
    title: "JWT Authentication",
    desc: "Secure authentication and role-based authorization supporting Citizens, Lawyers, Judges, and Administrators with protected API endpoints.",
  },
  {
    icon: Brain,
    title: "Google Gemini AI",
    desc: "Large Language Model powering conversational legal assistance, legal reasoning, judgment summarization, document generation, and intelligent legal guidance.",
  },
  {
    icon: Search,
    title: "Semantic Search",
    desc: "AI-powered semantic retrieval enables users to discover relevant legal information based on meaning rather than simple keyword matching.",
  },
  {
    icon: Database,
    title: "Retrieval-Augmented Generation (RAG)",
    desc: "Combines verified legal knowledge with Google Gemini AI to generate accurate, context-aware, and trustworthy legal responses.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Base",
    desc: "Comprehensive legal repository supporting Constitution of India, BNS, BNSS, BSA, Supreme Court judgments, Acts, Rules, Notifications, and legal references.",
  },
  {
    icon: Scale,
    title: "Legal Analytics",
    desc: "Advanced legal research tools including judgment summarization, legal document generation, case search, citation retrieval, and judicial analytics.",
  },
  {
    icon: Cpu,
    title: "Vector Embeddings",
    desc: "Vector-ready architecture designed for large-scale semantic indexing and intelligent retrieval across more than 100,000 legal documents.",
  },
  {
    icon: Mail,
    title: "External Services & APIs",
    desc: "Integrated with REST APIs, Google Translate, Speech Recognition, PDF generation, and multilingual legal assistance services.",
  },
];

const team = [
  {
    name: "Dr. Usha Rani",
    role: "Project Guide",
    specialty: "HOD of CSE Department",
  },
  {
    name: "Manyam Jagadeeswari",
    role: "Team Lead",
    specialty: "Full Stack Development, AI Integration & Project Coordination",
  },
  {
    name: "M.Akash",
    role: "Backend & API Developer",
    specialty: "Node.js, Express.js & REST API Development",
  },
  {
    name: "L. L. V. Parameswari",
    role: "Database & Knowledge Base Developer",
    specialty: "MongoDB Atlas, Data Management & Knowledge Base",
  },
  {
    name: "K. Yohan",
    role: "Testing & Documentation",
    specialty: "System Testing, Validation & Technical Documentation",
  },
];

const partners = [
  "Supreme Court of India",
  "e-Courts Mission Mode Project",
  "National Judicial Data Grid",
  "India Code",
  "National Legal Services Authority (NALSA)",
  "Constitution of India",
  "Bharatiya Nyaya Sanhita (BNS)",
  "Bharatiya Nagarik Suraksha Sanhita (BNSS)",
  "Bharatiya Sakshya Adhiniyam (BSA)",
];

export default function AboutPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-5xl mx-auto space-y-12 min-h-screen"
    >
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Award size={13} className="text-gold-400" /> Academic & Technological Research Initiative
        </div>
        <h1 className="text-3xl lg:text-4xl font-playfair font-bold text-white">About the Project</h1>
        <p className="text-gray-400 text-sm mt-1 max-w-3xl leading-relaxed">
          Advancing Digital Judiciary in India: A Hybrid Framework Leveraging
          Large Language Models and Conversational Intelligence for E-Court System
        </p>
      </div>

      {/* Project Overview */}
      <TiltCard maxTilt={3}>
        <div className="card-glass-3d rounded-3xl p-6 lg:p-8 flex flex-col lg:flex-row gap-8 items-start shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 flex items-center justify-center flex-shrink-0 shadow-[0_0_25px_rgba(212,175,55,0.4)] border border-white/20">
            <Scale size={28} className="text-graphite-950" />
          </div>
          <div>
            <h2 className="text-2xl font-playfair font-bold text-white mb-3">
              Project Overview
            </h2>
            <div className="text-sm text-gray-300 leading-relaxed mb-4 font-light">
              <p className="mb-4">
                <strong className="text-gold-300 font-semibold">
                  Advancing Digital Judiciary in India: A Hybrid Framework
                  Leveraging Large Language Models and Conversational Intelligence
                  for E-Court System
                </strong>{" "}
                — This is an AI-powered legal assistance platform developed to modernize
                legal research and judicial support in India. The system
                integrates conversational AI, Retrieval-Augmented Generation
                (RAG), Semantic Search, and intelligent legal analytics to provide
                fast, accurate, and context-aware legal assistance for Citizens,
                Lawyers, Judges, and Administrators.
              </p>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              The platform is developed using React, TypeScript, Tailwind CSS,
              Vite, Node.js, Express.js and MongoDB Atlas. It integrates Google
              Gemini AI, Retrieval-Augmented Generation (RAG), Semantic Search and
              Vector Embeddings to provide intelligent legal assistance, case
              research, judgment summarization, multilingual translation, voice
              interaction, document generation and legal analytics. The system is
              designed as a modern AI-powered digital judicial platform capable of
              supporting large volumes of Indian legal documents while providing
              fast, accurate and context-aware legal information.
            </p>
          </div>
        </div>
      </TiltCard>

      {/* Project Statistics */}
      <div>
        <h2 className="text-2xl font-playfair font-bold mb-6 text-white flex items-center gap-2.5">
          <Sparkles size={20} className="text-gold-400" /> Platform Metrics & Capacity
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { value: '100K+', label: 'Legal Documents Ready' },
            { value: '12+', label: 'AI Modules' },
            { value: '9+', label: 'Legal Resources' },
            { value: '4', label: 'User Roles' }
          ].map((stat, i) => (
            <TiltCard key={i} maxTilt={8}>
              <div className="card-glass-3d rounded-2xl p-6 text-center h-full">
                <h3 className="text-3xl font-playfair font-bold text-gold-400 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">{stat.value}</h3>
                <p className="text-xs text-gray-300 uppercase tracking-wider font-semibold mt-2">{stat.label}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Project Objectives */}
      <div>
        <h2 className="text-2xl font-playfair font-bold mb-6 text-white flex items-center gap-2.5">
          <Target size={20} className="text-cyan-400" /> Strategic Objectives
        </h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {objectives.map(({ icon: Icon, title, desc }) => (
            <TiltCard key={title} maxTilt={6}>
              <div className="card-glass-3d rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-4 shadow-inner">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-playfair font-bold text-gray-100 mb-2">
                    {title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">{desc}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div>
        <h2 className="text-2xl font-playfair font-bold mb-6 text-white flex items-center gap-2.5">
          <Code2 size={20} className="text-purple-400" /> Technology Stack
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {techStack.map(({ icon: Icon, title, desc }) => (
            <TiltCard key={title} maxTilt={6}>
              <div className="card-glass-3d rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-400 mb-3 shadow-inner">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-200 mb-2">
                    {title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">{desc}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 className="text-2xl font-playfair font-bold mb-6 text-white flex items-center gap-2.5">
          <Users size={20} className="text-emerald-400" /> Research & Development Team
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((m) => (
            <TiltCard key={m.name} maxTilt={6}>
              <div className="card-glass-3d rounded-2xl p-6 text-center h-full flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-500/20 to-gold-700/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-3 text-gold-300 text-xl font-serif font-bold shadow-lg">
                    {m.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="text-base font-playfair font-bold text-gray-100">{m.name}</h3>
                  <p className="text-xs text-gold-400 font-semibold mt-0.5">{m.role}</p>
                  <p className="text-xs text-gray-400 mt-2 font-light">{m.specialty}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Partners */}
      <div className="card-glass-3d rounded-3xl p-6 lg:p-8">
        <h2 className="text-xl font-playfair font-bold text-white mb-5 flex items-center gap-2">
          <Users size={20} className="text-gold-400" /> Integrated Legal Frameworks & Precedent Repositories
        </h2>
        <div className="grid sm:grid-cols-2 gap-3.5">
          {partners.map((p) => (
            <div
              key={p}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-black/25 hover:bg-black/40 transition-colors border border-white/5"
            >
              <ExternalLink size={15} className="text-gold-400 flex-shrink-0" />
              <span className="text-xs font-medium text-gray-200">{p}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer & Contact */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="card-glass-3d rounded-2xl p-6 border-amber-500/25 bg-amber-950/10">
          <h3 className="text-sm font-semibold text-amber-300 mb-2 flex items-center gap-2">
            <Shield size={15} /> Disclaimer
          </h3>
          <p className="text-xs text-amber-200/80 leading-relaxed font-light">
            This AI Legal Assistant has been developed for educational, academic
            research, and legal information purposes. Responses are generated
            using Google Gemini AI together with Retrieval-Augmented Generation
            (RAG) from verified Indian legal resources. The platform assists
            legal research and judicial analytics but should not replace
            professional legal advice or official judicial interpretation.
          </p>
        </div>
        <div className="card-glass-3d rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-gray-200 mb-2 flex items-center gap-2">
            <Mail size={15} className="text-gold-400" /> Academic Inquiries & Contact
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed mb-3 font-light">
            For research collaboration, data access, or technical inquiries
            regarding the LLM and AI chatbot integration.
          </p>
          <p className="text-xs text-gold-300 font-medium leading-relaxed">
            Dr. Usha Rani · Project Guide · Department of Computer Science &
            Engineering · Vignan's Lara Institute of Technology & Science
          </p>
        </div>
      </div>
    </motion.div>
  );
}
