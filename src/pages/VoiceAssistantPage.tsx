import { useState, useRef, useEffect } from 'react';
import {
  Mic, MicOff, Send, Volume2, Loader2, AlertCircle, Bot,
  Globe, Volume, Headphones, Scale, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { voiceService } from '../services/voiceService';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import TiltCard from '../components/TiltCard';

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  time: string;
}

export default function VoiceAssistantPage() {
  const { user } = useAuth();
  const { languages, currentLanguage, setCurrentLanguage, voiceLocale } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [supported, setSupported] = useState(true);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = voiceLocale;

    rec.onstart = () => {
      setIsListening(true);
      setError('');
    };

    rec.onresult = (event: BrowserSpeechRecognitionEvent) => {
      let final = '';
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      if (final) {
        setRecognizedText(final);
      } else if (interim) {
        setRecognizedText(interim);
      }
    };

    rec.onerror = (event: { error: string }) => {
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone permission.');
      } else if (event.error === 'no-speech') {
        setError('No speech detected. Please try again.');
      } else {
        setError('Speech recognition error: ' + event.error);
      }
    };

    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;

    return () => {
      try { rec.stop(); } catch { /* ignore cleanup stop */ }
    };
  }, [voiceLocale]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setRecognizedText('');
      recognitionRef.current.lang = voiceLocale;
      recognitionRef.current.start();
    }
  };

  const sendVoiceQuery = async () => {
    const text = recognizedText.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', text, time: now };
    setMessages((prev) => [...prev, userMsg]);
    setRecognizedText('');
    setIsProcessing(true);

    try {
      const response = await voiceService.processQuery(text, currentLanguage);
      const aiMsg: Message = {
        id: crypto.randomUUID(),
        role: 'ai',
        text: response.answer,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      if (ttsEnabled) {
        speakText(response.answer);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'I apologize, but I am unable to process your request at the moment.';
      const aiMsg: Message = {
        id: crypto.randomUUID(),
        role: 'ai',
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voiceLocale;
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Determine current Voice AI UI state
  const voiceState: 'LISTENING' | 'PROCESSING LEGAL QUERY' | 'AI RESPONSE' | 'IDLE' =
    isListening
      ? 'LISTENING'
      : isProcessing
      ? 'PROCESSING LEGAL QUERY'
      : messages.length > 0 && messages[messages.length - 1].role === 'ai'
      ? 'AI RESPONSE'
      : 'IDLE';

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 pt-24 max-w-5xl mx-auto space-y-8 min-h-screen flex flex-col font-sans"
    >
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Mic size={13} /> Conversational Audio Interface
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Multilingual Voice Assistant
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Speech-to-Text & Text-to-Speech legal consultation across 22 Indian regional languages
          </p>
        </div>

        {/* State Badge */}
        <div className="flex items-center gap-3">
          <div className={`px-4 py-2 rounded-2xl border text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 ${
            voiceState === 'LISTENING'
              ? 'bg-red-500/15 border-red-500/40 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse'
              : voiceState === 'PROCESSING LEGAL QUERY'
              ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
              : voiceState === 'AI RESPONSE'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
              : 'bg-white/[0.03] border-white/[0.08] text-gray-400'
          }`}>
            <span className={`w-2 h-2 rounded-full ${
              voiceState === 'LISTENING' ? 'bg-red-400 animate-ping' : voiceState === 'PROCESSING LEGAL QUERY' ? 'bg-cyan-400 animate-spin' : voiceState === 'AI RESPONSE' ? 'bg-emerald-400' : 'bg-gray-500'
            }`} />
            <span>{voiceState}</span>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="card-glass-3d p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <select
              value={currentLanguage}
              onChange={(e) => setCurrentLanguage(e.target.value)}
              className="bg-white/[0.04] border border-white/[0.1] text-white text-xs font-semibold rounded-xl py-2 pr-9 pl-3 appearance-none cursor-pointer focus:outline-none focus:border-gold-500/50 hover:bg-white/[0.08] transition-colors"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="bg-graphite-900">{l.label}</option>
              ))}
            </select>
            <Globe size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <span className="text-[11px] font-mono text-gray-400">Speech Locale: {voiceLocale}</span>
        </div>

        <button
          onClick={() => {
            if (ttsEnabled) stopSpeaking();
            setTtsEnabled(!ttsEnabled);
          }}
          className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            ttsEnabled
              ? 'bg-gold-500 text-graphite-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]'
              : 'bg-white/[0.04] border border-white/[0.1] text-gray-400 hover:text-white hover:bg-white/[0.08]'
          }`}
        >
          <Headphones size={15} />
          <span>{ttsEnabled ? 'Read-Aloud Active' : 'Enable Speech Output'}</span>
        </button>
      </div>

      <AnimatePresence>
        {!supported && (
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 backdrop-blur-md text-xs text-red-300">
            <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-12 gap-8 flex-1">
        {/* ── 3D AI SPHERE & AUDIO WAVEFORM STAGE ─────────────────────────── */}
        <TiltCard
          maxTilt={4}
          className="md:col-span-5 card-holographic-ai p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden h-full min-h-[420px]"
        >
          {/* Animated 3D AI Sphere Rings */}
          <div className="relative my-8 flex items-center justify-center">
            {/* Waveform Bar Halo (active when listening) */}
            <div className={`absolute -inset-8 flex items-center justify-center gap-1.5 transition-opacity duration-500 pointer-events-none ${isListening ? 'opacity-100' : 'opacity-0'}`}>
              {[...Array(16)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 bg-red-400 rounded-full animate-waveform shadow-[0_0_10px_rgba(239,68,68,0.6)]"
                  style={{ 
                    height: '24px', 
                    animationDelay: `${(i % 5) * 0.15}s`,
                  }}
                />
              ))}
            </div>

            {/* Orbiting Cyber Ring */}
            <div className={`absolute -inset-6 rounded-full border-2 border-dashed transition-all duration-700 pointer-events-none ${
              isProcessing
                ? 'border-cyan-400 animate-spin opacity-100'
                : 'border-white/10 animate-spin-slow opacity-40'
            }`} />

            {/* Main Microphone 3D Push Button */}
            <button
              onClick={toggleListening}
              disabled={!supported}
              className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center mx-auto transition-all duration-500 transform shadow-2xl ${
                isListening
                  ? 'bg-red-500/20 border-4 border-red-500 shadow-[0_0_60px_rgba(239,68,68,0.5)] scale-110'
                  : isProcessing
                  ? 'bg-cyan-500/20 border-4 border-cyan-400 shadow-[0_0_40px_rgba(6,182,212,0.4)] scale-105'
                  : 'bg-gradient-to-br from-gold-500/20 via-black to-gold-500/10 border-4 border-gold-500/40 hover:border-gold-400 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:scale-105'
              }`}
            >
              {isListening ? (
                <MicOff size={44} className="text-red-400 drop-shadow-[0_0_12px_rgba(239,68,68,0.8)] animate-pulse" />
              ) : isProcessing ? (
                <Loader2 size={44} className="text-cyan-400 animate-spin" />
              ) : (
                <Mic size={44} className="text-gold-400 drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
              )}
            </button>
          </div>

          <h3 className={`text-2xl font-serif font-bold mb-2 transition-colors duration-300 ${
            isListening ? 'text-red-400' : isProcessing ? 'text-cyan-300' : 'text-white'
          }`}>
            {voiceState === 'LISTENING' ? 'Listening to Query...' : voiceState === 'PROCESSING LEGAL QUERY' ? 'Analyzing Case Law...' : 'Tap to Consult'}
          </h3>
          <p className="text-xs text-gray-400 max-w-xs font-light leading-relaxed">
            {isListening
              ? 'Speak your legal question clearly. Speech is recognized in real time.'
              : isProcessing
              ? 'Query is being routed to Gemini legal models for statutory verification.'
              : 'Click the central microphone to speak your query in your regional language.'}
          </p>

          <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-[10px] text-gray-500 font-mono">
            <Shield size={12} className="text-emerald-400" />
            <span>Audio stream parsed locally • Zero permanent recording</span>
          </div>
        </TiltCard>

        {/* ── CONVERSATION TRANSCRIPT & MESSAGES ───────────────────────────── */}
        <div className="md:col-span-7 flex flex-col gap-4 h-[600px]">
          
          {/* Recognized Live Buffer Box */}
          <div className="card-glass-3d p-5 rounded-2xl shadow-lg relative overflow-hidden flex-shrink-0">
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
              <span className="flex items-center gap-1.5 text-gold-400">
                <Volume2 size={13} /> Live Recognized Speech Buffer
              </span>
              <span>{recognizedText.length} chars</span>
            </div>

            <div className="bg-black/40 border border-white/[0.06] rounded-xl p-4 min-h-[90px] flex flex-col justify-between">
              <p className={`text-xs sm:text-sm font-medium leading-relaxed ${recognizedText ? 'text-gray-100' : 'text-gray-600 italic font-light'}`}>
                {recognizedText || 'Speak into the microphone above to transcribe your query...'}
              </p>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.04] mt-2">
                <button
                  onClick={() => setRecognizedText('')}
                  disabled={!recognizedText || isProcessing}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white disabled:opacity-40 transition-colors"
                >
                  Clear Buffer
                </button>
                <button
                  onClick={sendVoiceQuery}
                  disabled={!recognizedText || isProcessing}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 disabled:opacity-40 text-graphite-950 font-bold text-xs px-5 py-2 rounded-xl flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                  {isProcessing ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                  <span>Submit Legal Query</span>
                </button>
              </div>
            </div>
          </div>

          {/* Transcript Scroll Area */}
          <div className="card-glass-3d p-5 rounded-2xl shadow-lg flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4">
            {messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500">
                <Bot size={28} className="text-gray-600 mb-2 opacity-60" />
                <p className="text-xs font-light">No voice consultations yet.<br/>Speak to begin the dialogue.</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0 text-gold-400">
                      <Scale size={15} />
                    </div>
                  )}

                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-graphite-950 font-medium'
                      : 'bg-white/[0.03] border border-white/[0.08] text-gray-200'
                  }`}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      {msg.role === 'ai' && (
                        <button
                          onClick={() => speakText(msg.text)}
                          className="w-6 h-6 rounded-md hover:bg-gold-500/20 text-gray-400 hover:text-gold-400 flex items-center justify-center flex-shrink-0 transition-colors"
                          title="Read Aloud"
                        >
                          <Volume size={13} />
                        </button>
                      )}
                    </div>
                    <p className={`text-[9px] mt-1 font-mono ${msg.role === 'user' ? 'text-graphite-950/70 text-right' : 'text-gray-500'}`}>
                      {msg.time}
                    </p>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                  )}
                </div>
              ))
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      </div>

      {/* Floating Speaking Bar */}
      <AnimatePresence>
        {isSpeaking && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 left-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center gap-4 bg-graphite-950/90 backdrop-blur-xl border border-gold-500/40 rounded-full py-2.5 px-6 shadow-[0_10px_40px_rgba(212,175,55,0.3)] z-50"
          >
            <Volume2 size={16} className="text-gold-400 animate-pulse" />
            <span className="text-xs font-semibold text-white">Synthesizing Voice Output...</span>
            <button
              onClick={stopSpeaking}
              className="text-[10px] font-bold uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors pl-2 border-l border-white/[0.2]"
            >
              Stop
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
