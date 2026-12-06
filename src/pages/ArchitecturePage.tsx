import { useEffect, useRef } from 'react';
import { User, Code2, Server, Brain, Database, Layers, ArrowDown, Shield, Zap, Globe, Cpu, Rss, HardDrive, FileSearch, Box, Scale } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const flowSteps = [
  {
    icon: User,
    title: 'Citizen / Lawyer / Judge',
    desc: 'End users access the platform via web browser or mobile device. Role-based access controls (Citizen, Lawyer, Judge) ensure tailored functionality.',
    color: 'from-blue-400 to-blue-600',
    shadow: 'shadow-blue-500/20',
  },
  {
    icon: Code2,
    title: 'React Frontend',
    desc: 'Modern SPA with React 18 + TypeScript + Tailwind CSS. Vite build tooling. Handles routing, auth context, state management, responsive UI, and protected routes.',
    color: 'from-cyan-400 to-cyan-600',
    shadow: 'shadow-cyan-500/20',
  },
  {
    icon: Server,
    title: 'Express.js Backend',
    desc: 'Node.js REST API with JWT authentication. Routes: /api/chat, /api/summarize, /api/cases, /api/documents. Orchestrates AI calls, database queries, and file processing.',
    color: 'from-emerald-400 to-emerald-600',
    shadow: 'shadow-emerald-500/20',
  },
  {
    icon: Brain,
    title: 'Gemini API',
    desc: 'Google Gemini large language model. Generates contextual legal responses, judgment summaries, structured legal analysis, and document drafting through the backend service.',
    color: 'from-purple-400 to-purple-600',
    shadow: 'shadow-purple-500/20',
  },
  {
    icon: Layers,
    title: 'MongoDB Text Retrieval + RAG',
    desc: 'Retrieval-Augmented Generation using the Knowledge Base MongoDB text index. The backend selects relevant published excerpts and supplies them to Gemini as verified context.',
    color: 'from-rose-400 to-rose-600',
    shadow: 'shadow-rose-500/20',
  },
  {
    icon: FileSearch,
    title: 'Legal Knowledge Base',
    desc: 'Structured legal database: Constitution Articles, Acts, Court Judgments, Case Law, Templates, and FAQs. Published entries are searched and used as Gemini context.',
    color: 'from-amber-400 to-amber-600',
    shadow: 'shadow-amber-500/20',
  },
  {
    icon: HardDrive,
    title: 'MongoDB',
    desc: 'NoSQL database with Mongoose ODM. Stores: user profiles, chat sessions, notifications, case records, user cases, generated documents, activity logs. Schema validation and indexes.',
    color: 'from-teal-400 to-teal-600',
    shadow: 'shadow-teal-500/20',
  },
  {
    icon: Zap,
    title: 'AI Response',
    desc: 'Structured legal output: Issue, Applicable Act, Section, Case Law, Required Documents, Court Jurisdiction, Procedure, Timeline, Government Links, Disclaimer.',
    color: 'from-gold-400 to-gold-600',
    shadow: 'shadow-gold-500/20',
  },
];

const techDetails = [
  { icon: Code2, label: 'React 18', value: 'Frontend', desc: 'Hooks, Context API, React Router v7, Tailwind CSS, Vite' },
  { icon: Server, label: 'Express.js', value: 'Backend API', desc: 'Node.js REST API, JWT auth, file upload handling, AI orchestration' },
  { icon: Brain, label: 'Gemini API', value: 'LLM Engine', desc: 'Google Gemini Pro for legal NLP, summarization, and drafting' },
  { icon: Layers, label: 'RAG Engine', value: 'MongoDB Text Search', desc: 'Published Knowledge Base retrieval and Gemini context grounding' },
  { icon: Database, label: 'MongoDB', value: 'Database', desc: 'NoSQL database, Mongoose ODM, Schema validation, Indexes' },
  { icon: Shield, label: 'JWT Auth', value: 'Security', desc: 'Token-based auth with role-based access control (Citizen, Lawyer, Judge)' },
  { icon: Globe, label: 'REST API', value: 'Communication', desc: 'JSON API between frontend and backend with CORS' },
  { icon: Rss, label: 'Express.js', value: 'Backend', desc: 'Node.js REST API with JWT auth, middleware, route handlers' },
];

const futureFeatures = [
  { icon: Box, label: 'Vector Database', desc: 'Pinecone/Weaviate for legal document embeddings and semantic search' },
  { icon: FileSearch, label: 'OCR Pipeline', desc: 'Extract text from scanned court documents and judgments' },
  { icon: Rss, label: 'Court API Integration', desc: 'Connect with e-Courts API, NJDG, and case tracking systems' },
  { icon: Globe, label: 'Semantic Search', desc: 'Natural language query across legal documents with AI relevance scoring' },
];

export default function ArchitecturePage() {
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.15 }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="p-6 lg:p-10 pt-24 lg:pt-24 max-w-6xl mx-auto space-y-16 min-h-screen">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Scale size={13} className="text-gold-400" /> Enterprise E-Court Infrastructure
        </div>
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">System Architecture</h1>
        <p className="text-gray-400 text-base leading-relaxed font-light">
          End-to-end architecture of the AI Legal Assistant for Indian E-Courts — A highly scalable, secure, AI-powered legal platform utilizing Retrieval-Augmented Generation (RAG).
        </p>
      </div>

      {/* Flow Diagram */}
      <div className="relative py-10">
        {/* Animated glowing central line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-gold-500/50 hidden lg:block rounded-full shadow-[0_0_20px_rgba(168,85,247,0.4)]" />

        <div className="space-y-8">
          {flowSteps.map((step, idx) => {
            const Icon = step.icon;
            const isLeft = idx % 2 === 0;
            return (
              <div key={step.title}>
                <div
                  ref={(el) => { stepRefs.current[idx] = el; }}
                  className={`relative flex items-center gap-8 opacity-0 translate-y-10 transition-all duration-700 ease-out ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                  style={{ transitionDelay: `${Math.min(idx * 150, 600)}ms` }}
                >
                  <div className={`flex-1 ${isLeft ? 'lg:text-right' : 'lg:text-left'}`}>
                    <TiltCard maxTilt={5}>
                      <div className="card-glass-3d p-6 group transition-all shadow-xl hover:border-gold-500/40 rounded-2xl">
                        <div className={`flex items-center gap-4 mb-4 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg ${step.shadow}`}>
                            <Icon size={24} className="text-white" />
                          </div>
                          <h3 className="text-lg font-playfair font-bold text-gray-100 tracking-wide">{step.title}</h3>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed font-light">{step.desc}</p>
                      </div>
                    </TiltCard>
                  </div>
                  
                  {/* Central Node */}
                  <div className="hidden lg:flex w-12 h-12 rounded-full bg-graphite-950 border-4 border-gold-500/30 items-center justify-center z-10 flex-shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${step.color} animate-pulse shadow-lg ${step.shadow}`} />
                  </div>
                  
                  <div className="flex-1 hidden lg:block" />
                </div>
                {idx < flowSteps.length - 1 && (
                  <div className="flex justify-center py-4 lg:hidden">
                    <ArrowDown size={24} className="text-gold-400/40 animate-bounce" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tech Stack Grid */}
      <div className="pt-10 border-t border-white/[0.05]">
        <h2 className="text-3xl font-playfair font-bold text-center text-white mb-10">Core Technology Stack</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techDetails.map((tech) => {
            const Icon = tech.icon;
            return (
              <TiltCard key={tech.label} maxTilt={8}>
                <div className="card-glass-3d rounded-2xl p-5 hover:border-gold-500/40 transition-all h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center shadow-inner">
                        <Icon size={20} className="text-gold-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-100 tracking-wide">{tech.label}</h3>
                        <p className="text-xs text-gold-400 font-semibold">{tech.value}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">{tech.desc}</p>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Future Ready */}
        <div className="card-glass-3d rounded-2xl p-8">
          <h2 className="text-2xl font-playfair font-bold text-white mb-4 flex items-center gap-3">
            <Cpu size={24} className="text-cyan-400" /> Future Scalability
          </h2>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed font-light">The platform is architected with modularity in mind, allowing seamless integration of future enhancements:</p>
          <div className="space-y-4">
            {futureFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.label} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-200">{f.label}</h3>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed font-light">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Data Flow Summary */}
        <div className="card-glass-3d rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-gold-500/10 blur-[80px] rounded-full pointer-events-none" />
          
          <h2 className="text-2xl font-playfair font-bold text-white mb-6 flex items-center gap-3 relative z-10">
            <Layers size={24} className="text-gold-400" /> Operational Pipeline
          </h2>
          <div className="space-y-4 relative z-10">
            {[
              { num: '1', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40', text: 'User submits a legal query via chat or case search interface.' },
              { num: '2', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40', text: 'React frontend validates input and securely transmits to Express backend.' },
              { num: '3', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40', text: 'Backend parses query and queries MongoDB Knowledge Base.' },
              { num: '4', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40', text: 'RAG engine retrieves highly relevant verified legal excerpts.' },
              { num: '5', color: 'bg-rose-500/20 text-rose-300 border-rose-500/40', text: 'Context is injected into Gemini prompt to prevent hallucination.' },
              { num: '6', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40', text: 'Gemini constructs structured legal analysis with accurate citations.' },
              { num: '7', color: 'bg-gold-500/20 text-gold-300 border-gold-500/40', text: 'Response is finalized, logged, and streamed back to the client UI.' },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-3.5 group">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold border flex-shrink-0 mt-0.5 ${item.color} shadow-sm group-hover:scale-110 transition-transform`}>
                  {item.num}
                </span>
                <span className="text-sm text-gray-300 leading-relaxed font-light">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
