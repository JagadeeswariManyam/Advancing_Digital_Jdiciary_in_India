import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Send, Sparkles, Scale, RotateCcw, History, X, Globe,
  Loader2, Trash2, MessageSquare, Download, Copy, Check, Share2,
  Mic, MicOff, AlertCircle, CheckCircle2,
  BookOpen, Landmark, Layers, Brain
} from 'lucide-react';
import { chatService, sampleQuestions, type StructuredResponse } from '../services/chatService';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { languageService } from '../services/languageService';
import MarkdownRenderer from '../components/MarkdownRenderer';
import Recommendations, { RecommendationData } from '../components/Recommendations';
import { generateLegalPDF, shareText } from '../utils/pdfExport';
import { motion, AnimatePresence } from 'framer-motion';

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((e: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  time: string;
  structured?: StructuredResponse;
  recommendations?: RecommendationData;
  error?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  created_at: string;
}

const pipelineStages = [
  'USER QUERY',
  'SEARCHING LEGAL KNOWLEDGE',
  'RELEVANT CONTEXT RETRIEVAL',
  'GEMINI PROCESSING',
  'STRUCTURED RESPONSE'
];

export default function ChatbotPage() {
  const { user } = useAuth();
  const { languages, currentLanguage, setCurrentLanguage, voiceLocale } = useLanguage();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingStage, setTypingStage] = useState(0);
  const [showHistory, setShowHistory] = useState(true);
  const [showContextPanel, setShowContextPanel] = useState(true);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const loadSessions = useCallback(async () => {
    if (!user) return;
    setLoadingHistory(true);
    try {
      const { sessions } = await chatService.getSessions();
      setChatSessions(sessions.map((s) => ({
        id: s._id,
        title: s.title,
        created_at: s.createdAt
      })));
    } catch {
      // ignore session load errors
    }
    setLoadingHistory(false);
  }, [user]);

  useEffect(() => {
    if (user) loadSessions();
  }, [user, loadSessions]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Stage animator when isTyping is true
  useEffect(() => {
    if (!isTyping) {
      setTypingStage(0);
      return;
    }
    const interval = setInterval(() => {
      setTypingStage((prev) => (prev < pipelineStages.length - 1 ? prev + 1 : prev));
    }, 700);
    return () => clearInterval(interval);
  }, [isTyping]);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) { setVoiceSupported(false); return; }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = voiceLocale;
    rec.onstart = () => { setIsListening(true); setError(''); };
    rec.onresult = (e: BrowserSpeechRecognitionEvent) => {
      let finalText = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript;
      }
      if (finalText) setInput((prev) => (prev ? prev + ' ' : '') + finalText);
    };
    rec.onerror = (e: { error: string }) => {
      setIsListening(false);
      if (e.error === 'not-allowed') setError('Microphone access denied. Please allow microphone permission.');
      else if (e.error === 'no-speech') setError('No speech detected. Please try again.');
    };
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
    return () => { try { rec.stop(); } catch { /* ignore cleanup stop */ } };
  }, [voiceLocale]);

  async function loadSessionMessages(sid: string) {
    setSessionId(sid);
    try {
      const { messages } = await chatService.getSessionMessages(sid);
      setMessages(
        messages.map((m) => ({
          id: m._id,
          role: m.role,
          text: m.text,
          time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          structured: m.structured,
          recommendations: m.structured?.recommendations,
        }))
      );
    } catch {
      // ignore load failure
    }
  }

  const send = async (text?: string) => {
    const userText = text || input.trim();
    if (!userText || isTyping) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', text: userText, time: now };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setTypingStage(0);
    setError('');

    try {
      const response = await chatService.sendMessage(userText, currentLanguage, sessionId || undefined);
      setSessionId(response.sessionId);
      const recs: RecommendationData = response.message.structured?.recommendations || {};
      const aiMsg: ChatMessage = {
        id: response.message.id,
        role: 'ai',
        text: response.message.text,
        time: new Date(response.message.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        structured: response.message.structured,
        recommendations: recs,
      };
      setMessages((prev) => [...prev, aiMsg]);
      loadSessions();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to process your request at the moment.';
      const aiMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'ai',
        text: msg,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        error: true,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setError(msg);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setSessionId(null);
    setError('');
    inputRef.current?.focus();
  };

  const deleteSession = async (sid: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await chatService.deleteSession(sid);
    if (sid === sessionId) {
      setMessages([]);
      setSessionId(null);
    }
    await loadSessions();
  };

  const toggleVoice = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.lang = voiceLocale;
      recognitionRef.current.start();
    }
  };

  const copyMessage = (msg: ChatMessage) => {
    const full = msg.structured ? `${msg.text}\n\n${JSON.stringify(msg.structured, null, 2)}` : msg.text;
    navigator.clipboard.writeText(full);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const shareMessage = async (msg: ChatMessage) => {
    await shareText('AI Legal Assistant Response', msg.text);
  };

  const downloadMessagePDF = (msg: ChatMessage) => {
    const s = msg.structured || {};
    generateLegalPDF({
      title: 'AI Legal Response',
      subtitle: 'AI Legal Assistant for Indian E-Courts',
      meta: [
        { label: 'Language', value: languageService.getLabel(currentLanguage) },
        { label: 'Generated', value: new Date().toLocaleString() },
      ],
      sections: [
        { heading: 'Response', body: msg.text },
        ...(s.relevantActs?.length ? [{ heading: 'Relevant Acts', body: s.relevantActs.join('\n') }] : []),
        ...(s.relevantSections?.length ? [{ heading: 'Relevant Sections', body: s.relevantSections.join('\n') }] : []),
        ...(s.legalRights?.length ? [{ heading: 'Legal Rights', body: s.legalRights.join('\n') }] : []),
        ...(s.filingProcedure?.length ? [{ heading: 'Filing Procedure', body: s.filingProcedure.map((p: string, i: number) => `${i + 1}. ${p}`).join('\n') }] : []),
        ...(s.requiredDocuments?.length ? [{ heading: 'Required Documents', body: s.requiredDocuments.join('\n') }] : []),
        ...(s.courtToApproach ? [{ heading: 'Court to Approach', body: s.courtToApproach }] : []),
        ...(s.estimatedTimeline ? [{ heading: 'Estimated Timeline', body: s.estimatedTimeline }] : []),
      ],
      footer: s.disclaimer || 'AI-generated legal information for research purposes only. Not a substitute for professional legal advice.',
    });
  };

  // Find the latest AI message with structured data for the Right Context Panel
  const latestAiStructured = [...messages].reverse().find(m => m.role === 'ai' && m.structured)?.structured;

  const currentLang = languageService.getLabel(currentLanguage);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#0a0a0f] text-white relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-gold-500/[0.025] rounded-full blur-[140px]" />
      </div>

      {/* Top Header Bar */}
      <header className="px-5 py-3 border-b border-white/[0.06] bg-graphite-950/80 backdrop-blur-xl z-20 relative flex items-center justify-between shadow-glass">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <Scale size={20} className="text-graphite-950 font-bold" />
          </div>
          <div>
            <h1 className="text-base font-serif font-bold text-white tracking-wide flex items-center gap-2">
              <span>Legal Intelligence Workspace</span>
              <span className="text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20">
                Gemini AI
              </span>
            </h1>
            <p className="text-[10px] text-gray-400 font-mono">E-Courts Mission Mode Project Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Language Selector */}
          <div className="relative">
            <select
              value={currentLanguage}
              onChange={(e) => setCurrentLanguage(e.target.value)}
              className="appearance-none bg-white/[0.04] border border-white/[0.1] text-xs text-gray-200 py-1.5 pr-7 pl-2.5 rounded-lg cursor-pointer hover:bg-white/[0.08] transition-colors focus:outline-none focus:border-gold-500/50"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="bg-graphite-900 text-white">{l.label}</option>
              ))}
            </select>
            <Globe size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Toggle History */}
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`p-2 rounded-lg text-xs flex items-center gap-1.5 transition-all border ${
              showHistory
                ? 'bg-gold-500/15 border-gold-500/30 text-gold-300'
                : 'bg-white/[0.03] border-white/[0.08] text-gray-400 hover:text-white'
            }`}
            title="Toggle Sessions History"
          >
            <History size={14} />
            <span className="hidden sm:inline">History</span>
          </button>

          {/* Toggle Context Panel */}
          <button
            onClick={() => setShowContextPanel(!showContextPanel)}
            className={`p-2 rounded-lg text-xs flex items-center gap-1.5 transition-all border ${
              showContextPanel
                ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                : 'bg-white/[0.03] border-white/[0.08] text-gray-400 hover:text-white'
            }`}
            title="Toggle Legal Context Panel"
          >
            <Layers size={14} />
            <span className="hidden sm:inline">Legal Context</span>
          </button>

          {/* Clear Button */}
          <button
            onClick={clearChat}
            className="p-2 bg-white/[0.03] hover:bg-red-500/10 border border-white/[0.08] hover:border-red-500/30 rounded-lg text-xs flex items-center gap-1.5 text-gray-400 hover:text-red-400 transition-colors"
            title="Clear Current Chat"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      {/* ── 3-COLUMN WORKSPACE: LEFT (History) | CENTER (Chat) | RIGHT (Context) ── */}
      <div className="flex-1 flex overflow-hidden w-full relative z-10">

        {/* ── COLUMN 1: LEFT SESSIONS & HISTORY ────────────────────────────── */}
        <AnimatePresence>
          {showHistory && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-r border-white/[0.06] bg-graphite-950/60 backdrop-blur-xl flex flex-col z-20 overflow-hidden flex-shrink-0"
            >
              <div className="p-3.5 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Past Consultations</span>
                <span className="text-[10px] text-gray-500">{chatSessions.length} saved</span>
              </div>

              <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5 custom-scrollbar">
                {loadingHistory ? (
                  <div className="flex items-center justify-center py-10">
                    <Loader2 size={18} className="text-gold-400 animate-spin" />
                  </div>
                ) : chatSessions.length === 0 ? (
                  <div className="text-center py-12 px-4 text-xs text-gray-500 font-light">
                    <MessageSquare size={24} className="mx-auto mb-2 opacity-30" />
                    <p>No previous conversations recorded</p>
                  </div>
                ) : (
                  chatSessions.map((session) => (
                    <div key={session.id} className="group relative">
                      <button
                        onClick={() => loadSessionMessages(session.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all duration-200 border ${
                          session.id === sessionId
                            ? 'bg-gold-500/10 border-gold-500/30 text-white shadow-inner'
                            : 'bg-white/[0.02] border-transparent hover:bg-white/[0.05] text-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <MessageSquare size={13} className={session.id === sessionId ? 'text-gold-400' : 'text-gray-500'} />
                          <p className="text-xs font-medium truncate w-[180px]">{session.title}</p>
                        </div>
                        <p className="text-[10px] text-gray-500 pl-5">{new Date(session.created_at).toLocaleDateString()}</p>
                      </button>
                      <button
                        onClick={(e) => deleteSession(session.id, e)}
                        className="absolute right-2 top-3 p-1 rounded-md text-gray-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                        title="Delete Session"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ── COLUMN 2: CENTER AI CONVERSATION STREAM & INPUT ─────────────── */}
        <main className="flex-1 flex flex-col overflow-hidden relative min-w-0 bg-[#0a0a0f]">
          
          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-10 py-6 custom-scrollbar space-y-6">
            
            {/* Zero State */}
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center min-h-full py-8 text-center max-w-2xl mx-auto">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-gold-500/20 to-black border border-gold-500/30 flex items-center justify-center mb-6 shadow-[0_0_35px_rgba(212,175,55,0.25)]">
                  <Scale size={36} className="text-gold-400 animate-pulse" />
                </div>
                
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                  Legal Intelligence Workspace
                </h2>
                
                <p className="text-xs sm:text-sm text-gray-400 font-light mb-8 max-w-lg leading-relaxed">
                  Query Indian statutes, constitutional remedies, court procedures, or landmark precedents. Currently operating in <span className="text-gold-400 font-semibold">{currentLang}</span>.
                </p>

                {/* Sample Prompt Chips */}
                <div className="grid sm:grid-cols-2 gap-3 w-full text-left">
                  {sampleQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="p-3.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.08] hover:border-gold-500/40 text-xs text-gray-300 hover:text-white transition-all flex items-start gap-2.5 group shadow-sm"
                    >
                      <Sparkles size={14} className="text-gold-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className="leading-snug">{q}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Render Messages */}
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {/* AI Avatar */}
                {msg.role === 'ai' && (
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-500/20 to-black border border-gold-500/30 flex items-center justify-center flex-shrink-0 shadow-md">
                    <Scale size={16} className="text-gold-400" />
                  </div>
                )}

                {/* Bubble Container */}
                <div className={`max-w-[85%] lg:max-w-[78%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  
                  {/* Bubble Surface */}
                  <div className={`p-4 sm:p-5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-gold-600/90 to-gold-500/90 text-graphite-950 font-medium shadow-[0_5px_20px_rgba(212,175,55,0.25)]'
                      : 'card-holographic-ai border-white/[0.1] text-gray-200'
                  }`}>
                    {msg.role === 'user' ? (
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="prose prose-invert max-w-none text-xs sm:text-sm">
                        <MarkdownRenderer content={msg.text} />
                        {msg.recommendations && <Recommendations data={msg.recommendations} />}
                      </div>
                    )}
                  </div>

                  {/* Message Meta & Action Toolbar */}
                  <div className="flex items-center gap-3 mt-1.5 px-1 text-[10px] text-gray-500">
                    <span>{msg.time}</span>
                    {msg.role === 'ai' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyMessage(msg)}
                          className="hover:text-gold-400 transition-colors flex items-center gap-1"
                          title="Copy Full Response"
                        >
                          {copiedId === msg.id ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                          <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                        </button>

                        <button
                          onClick={() => downloadMessagePDF(msg)}
                          className="hover:text-gold-400 transition-colors flex items-center gap-1"
                          title="Export as Verified Legal PDF"
                        >
                          <Download size={11} />
                          <span>PDF</span>
                        </button>

                        <button
                          onClick={() => shareMessage(msg)}
                          className="hover:text-gold-400 transition-colors flex items-center gap-1"
                          title="Share"
                        >
                          <Share2 size={11} />
                          <span>Share</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* User Avatar */}
                {msg.role === 'user' && (
                  <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/[0.1] flex items-center justify-center flex-shrink-0 text-white font-bold text-xs">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                )}
              </motion.div>
            ))}

            {/* ── VISUAL QUERY PROCESSING PIPELINE ANIMATION ──────────────── */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-holographic-ai p-4 rounded-2xl max-w-lg border border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.2)]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                    <Brain size={18} className="text-cyan-400 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white tracking-wide">Processing Legal Query</p>
                    <p className="text-[10px] text-cyan-300 font-mono">Gemini Multimodal Legal Reasoning</p>
                  </div>
                </div>

                {/* Visual Animated Pipeline Steps */}
                <div className="space-y-1.5 pt-2 border-t border-white/[0.08]">
                  {pipelineStages.map((stage, idx) => (
                    <div key={stage} className="flex items-center gap-2 text-[10px]">
                      {idx < typingStage ? (
                        <CheckCircle2 size={12} className="text-emerald-400 flex-shrink-0" />
                      ) : idx === typingStage ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping flex-shrink-0" />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20 flex-shrink-0" />
                      )}
                      <span className={`font-mono ${
                        idx === typingStage
                          ? 'text-cyan-300 font-bold'
                          : idx < typingStage
                          ? 'text-gray-400 line-through opacity-70'
                          : 'text-gray-600'
                      }`}>
                        {stage}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Bottom Prompt Input Stage */}
          <div className="p-4 sm:p-5 border-t border-white/[0.06] bg-graphite-950/90 backdrop-blur-xl relative z-10">
            {error && (
              <div className="mb-2 p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300 flex items-center gap-2">
                <AlertCircle size={14} className="text-red-400 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="relative flex items-center gap-2 bg-white/[0.04] border border-white/[0.1] rounded-2xl p-1.5 focus-within:border-gold-500/50 focus-within:bg-white/[0.06] transition-all shadow-inner">
              {/* Mic Speech Button */}
              {voiceSupported && (
                <button
                  type="button"
                  onClick={toggleVoice}
                  className={`p-2.5 rounded-xl transition-all ${
                    isListening
                      ? 'bg-red-500 text-white animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                  title={isListening ? 'Stop Listening' : 'Voice Input'}
                >
                  {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
              )}

              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder={`Ask any Indian legal query in ${currentLang}... (Press Enter to send)`}
                className="flex-1 bg-transparent border-0 text-xs sm:text-sm text-white placeholder:text-gray-500 focus:outline-none resize-none py-2 px-1 max-h-32"
              />

              <button
                onClick={() => send()}
                disabled={!input.trim() || isTyping}
                className="p-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-graphite-950 font-bold transition-all disabled:opacity-40 disabled:pointer-events-none shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-105 active:scale-95"
              >
                {isTyping ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </div>
            
            <p className="text-[10px] text-gray-500 text-center mt-2 font-light">
              AI Legal Assistant uses verified Indian E-Courts data. Output is for research purposes and requires verification.
            </p>
          </div>
        </main>

        {/* ── COLUMN 3: RIGHT RELEVANT LEGAL CONTEXT & RETRIEVED INFO ──────── */}
        <AnimatePresence>
          {showContextPanel && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 310, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-l border-white/[0.06] bg-graphite-950/70 backdrop-blur-xl flex flex-col z-20 overflow-hidden flex-shrink-0"
            >
              <div className="p-3.5 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Layers size={13} /> Retrieved Legal Context
                </span>
                <button
                  onClick={() => setShowContextPanel(false)}
                  className="p-1 rounded-md text-gray-500 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar text-xs">
                {latestAiStructured ? (
                  <>
                    {/* Relevant Acts */}
                    {(latestAiStructured.relevantActs?.length ?? 0) > 0 && (
                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-2 flex items-center gap-1.5">
                          <BookOpen size={12} /> Relevant Acts
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {latestAiStructured.relevantActs?.map((act: string, i: number) => (
                            <span key={i} className="px-2 py-0.5 rounded-md bg-gold-500/10 border border-gold-500/20 text-gold-300 text-[11px]">
                              {act}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Relevant Sections */}
                    {(latestAiStructured.relevantSections?.length ?? 0) > 0 && (
                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
                          <Scale size={12} /> Statutory Sections
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {latestAiStructured.relevantSections?.map((sec: string, i: number) => (
                            <span key={i} className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[11px] font-mono">
                              {sec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Court to Approach */}
                    {latestAiStructured.courtToApproach && (
                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-purple-400 mb-1 flex items-center gap-1.5">
                          <Landmark size={12} /> Court Jurisdiction
                        </p>
                        <p className="text-gray-300 font-medium leading-relaxed">{latestAiStructured.courtToApproach}</p>
                      </div>
                    )}

                    {/* Estimated Timeline */}
                    {latestAiStructured.estimatedTimeline && (
                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                          Estimated Timeline
                        </p>
                        <p className="text-gray-300 leading-relaxed">{latestAiStructured.estimatedTimeline}</p>
                      </div>
                    )}

                    {/* Filing Steps */}
                    {(latestAiStructured.filingProcedure?.length ?? 0) > 0 && (
                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-2">
                          Procedural Roadmap
                        </p>
                        <ol className="space-y-1.5 text-gray-300 list-decimal pl-4">
                          {latestAiStructured.filingProcedure?.map((p: string, i: number) => (
                            <li key={i} className="leading-snug">{p}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </>
                ) : (
                  /* Default Statutory Reference Knowledge Base */
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center">
                      <Scale size={24} className="text-gold-400 mx-auto mb-2 opacity-80" />
                      <p className="text-xs font-semibold text-white">Live Knowledge Retrieval</p>
                      <p className="text-[10px] text-gray-400 mt-1">
                        Ask a question to see extracted statutory sections, binding precedents, and court jurisdiction remedies.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Connected Knowledge</p>
                      <div className="space-y-2 text-gray-400 text-[11px]">
                        <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-400" /> Constitution of India</div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-400" /> Indian Penal Code (IPC / BNS)</div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-400" /> Code of Criminal Procedure</div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-400" /> Code of Civil Procedure</div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-400" /> Information Technology Act</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
