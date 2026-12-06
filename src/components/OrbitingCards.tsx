import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale, MessageSquare, Search, FileText, BookOpen,
  Mic, Globe, Briefcase, Sparkles
} from 'lucide-react';

interface OrbitItem {
  title: string;
  desc: string;
  icon: React.ElementType;
  to: string;
  color: string;
  glow: string;
}

const orbitItems: OrbitItem[] = [
  { title: 'AI Legal Chat', desc: 'Constitutional & statutory assistance', icon: MessageSquare, to: '/chatbot', color: 'from-blue-500 to-indigo-600', glow: 'rgba(59, 130, 246, 0.4)' },
  { title: 'Case Search', desc: '1M+ indexed Indian court cases', icon: Search, to: '/search', color: 'from-amber-500 to-gold-600', glow: 'rgba(212, 175, 55, 0.4)' },
  { title: 'Legal Knowledge', desc: 'Bare Acts, IPC, CrPC, IT Act', icon: BookOpen, to: '/knowledge', color: 'from-emerald-500 to-teal-600', glow: 'rgba(16, 185, 129, 0.4)' },
  { title: 'Judgments', desc: 'Instant AI summaries & citations', icon: FileText, to: '/summarizer', color: 'from-purple-500 to-pink-600', glow: 'rgba(168, 85, 247, 0.4)' },
  { title: 'Voice Assistant', desc: 'Multilingual speech legal queries', icon: Mic, to: '/voice', color: 'from-cyan-500 to-blue-600', glow: 'rgba(6, 182, 212, 0.4)' },
  { title: 'Legal Documents', desc: 'Drafting petitions & legal notices', icon: Briefcase, to: '/documents', color: 'from-gold-400 to-amber-600', glow: 'rgba(245, 158, 11, 0.4)' },
  { title: 'Multilingual', desc: '22 Indian official languages', icon: Globe, to: '/chatbot', color: 'from-indigo-500 to-cyan-500', glow: 'rgba(99, 102, 241, 0.4)' },
];

export default function OrbitingCards() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeItem, setActiveItem] = useState<OrbitItem | null>(null);

  // Orbit radius settings
  const radius = 260; // pixels

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[640px] flex items-center justify-center my-12 perspective-1000 overflow-hidden">
      {/* Ambient background glow behind the orbit */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-gold-500/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute w-[360px] h-[360px] rounded-full bg-blue-500/[0.03] blur-3xl pointer-events-none" />

      {/* Orbit Track Rings (perspective tilted) */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ transform: 'rotateX(55deg)' }}
      >
        <div className="w-[520px] h-[520px] rounded-full border border-white/[0.08] shadow-[0_0_50px_rgba(212,175,55,0.06)]" />
        <div className="absolute w-[540px] h-[540px] rounded-full border border-dashed border-gold-500/20 animate-spin-slow" />
        <div className="absolute w-[380px] h-[380px] rounded-full border border-white/[0.04]" />
      </div>

      {/* Central 3D Core: AI LEGAL ASSISTANT */}
      <div 
        className="relative z-20 flex flex-col items-center justify-center text-center p-8 rounded-full w-48 h-48 bg-gradient-to-br from-graphite-900/90 to-black/90 border border-gold-500/30 backdrop-blur-2xl shadow-[0_0_60px_rgba(212,175,55,0.25)] group cursor-default transition-all duration-500 hover:scale-105"
        style={{ transform: 'translateZ(30px)' }}
      >
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-gold-500/20 via-cyan-500/20 to-gold-500/20 blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <Scale size={24} className="text-gold-400 animate-pulse" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-400">Core Engine</span>
          <h4 className="text-sm font-serif font-bold text-white mt-0.5 leading-tight">AI LEGAL ASSISTANT</h4>
          <span className="text-[9px] text-gray-400 mt-1">E-Courts Platform</span>
        </div>
      </div>

      {/* Orbiting Elements Container */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className={`absolute w-full h-full flex items-center justify-center transition-all ${
            isPaused ? 'animation-pause' : ''
          }`}
          style={{
            animation: 'orbit 40s linear infinite',
            transformStyle: 'preserve-3d',
            pointerEvents: 'auto',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => { setIsPaused(false); setActiveItem(null); }}
        >
          {orbitItems.map((item, index) => {
            const total = orbitItems.length;
            const angleDeg = (index / total) * 360;
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = Math.cos(angleRad) * radius;
            const y = Math.sin(angleRad) * (radius * 0.55); // compressed for 3D tilt feel

            return (
              <div
                key={item.title}
                className="absolute flex items-center justify-center"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Counter-rotate card to keep text upright */}
                <div
                  style={{
                    animation: 'counter-orbit 40s linear infinite',
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                >
                  <Link
                    to={item.to}
                    onMouseEnter={() => setActiveItem(item)}
                    className="block group relative"
                  >
                    <div className="w-36 p-3 rounded-2xl bg-graphite-900/90 border border-white/[0.1] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-gold-500/50 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex flex-col items-center text-center">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-2 shadow-md group-hover:scale-110 transition-transform`}>
                        <item.icon size={18} />
                      </div>
                      <p className="text-xs font-semibold text-white group-hover:text-gold-300 transition-colors truncate w-full">{item.title}</p>
                      <p className="text-[9px] text-gray-400 mt-0.5 line-clamp-1 leading-snug">{item.desc}</p>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active tooltip indicator below */}
      {activeItem && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-graphite-900/90 border border-gold-500/30 backdrop-blur-xl text-xs text-gray-300 flex items-center gap-2 pointer-events-none z-30 shadow-2xl">
          <Sparkles size={14} className="text-gold-400" />
          <span>Click to explore <strong>{activeItem.title}</strong> — {activeItem.desc}</span>
        </div>
      )}

      {/* Orbit Keyframes CSS */}
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes counter-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .animation-pause {
          animation-play-state: paused !important;
        }
      `}</style>
    </div>
  );
}
