import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, FileText, Download, Copy, Check, FileCheck, AlertCircle, FilePlus, Loader2, Sparkles, X, Scale } from 'lucide-react';
import { documentService } from '../services/documentService';
import { generateLegalPDF, downloadTextFile } from '../utils/pdfExport';
import TiltCard from '../components/TiltCard';

interface DocumentTemplate {
  id: string;
  type: string;
  name: string;
  description: string;
  category: string;
  fields: string[];
}

interface GeneratedDoc {
  title: string;
  content: string;
  type: string;
}

const templateData: DocumentTemplate[] = [
  { id: '1', type: 'consumer_complaint', name: 'Consumer Complaint', description: 'File under Consumer Protection Act 2019', category: 'Consumer', fields: ['complainantName', 'address', 'phone', 'oppositeParty', 'complaintDetails', 'reliefSought', 'claimAmount'] },
  { id: '2', type: 'legal_notice', name: 'Legal Notice', description: 'Send before filing suit', category: 'General', fields: ['senderName', 'senderAddress', 'recipientName', 'recipientAddress', 'subject', 'noticeBody', 'demand'] },
  { id: '3', type: 'rti_application', name: 'RTI Application', description: 'Right to Information request', category: 'Governance', fields: ['applicantName', 'address', 'phone', 'informationRequired', 'department'] },
  { id: '4', type: 'fir_draft', name: 'FIR Draft', description: 'Police complaint', category: 'Criminal', fields: ['complainantName', 'address', 'incidentDate', 'incidentPlace', 'accusedDetails', 'offenceDescription', 'witnesses'] },
  { id: '5', type: 'general_affidavit', name: 'General Affidavit', description: 'Sworn affidavit template', category: 'General', fields: ['deponentName', 'address', 'affidavitContent', 'purpose'] },
  { id: '6', type: 'rental_agreement', name: 'Rental Agreement', description: 'Residential lease', category: 'Property', fields: ['landlordName', 'tenantName', 'propertyAddress', 'rentAmount', 'duration', 'securityDeposit', 'startDate'] },
  { id: '7', type: 'employment_complaint', name: 'Employment Complaint', description: 'Against employer', category: 'Labour', fields: ['employeeName', 'employerName', 'designation', 'complaintDetails', 'reliefSought'] },
];

export default function DocumentGeneratorPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [generatedDoc, setGeneratedDoc] = useState<GeneratedDoc | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const selectTemplate = (t: DocumentTemplate) => {
    setSelectedTemplate(t);
    setFormData({});
    setGeneratedDoc(null);
    setError('');
  };

  const handleGenerate = async () => {
    if (!selectedTemplate) return;
    setLoading(true);
    setError('');
    setGeneratedDoc(null);
    try {
      const result = await documentService.generateDocument(selectedTemplate.type, formData);
      setGeneratedDoc({ title: selectedTemplate.name, content: result.document.content || '', type: selectedTemplate.type });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to generate document.');
    } finally {
      setLoading(false);
    }
  };

  const downloadDoc = () => {
    if (!generatedDoc) return;
    downloadTextFile(`${generatedDoc.title.replace(/\s+/g, '_')}.txt`, generatedDoc.content);
  };

  const downloadDocPDF = () => {
    if (!generatedDoc) return;
    generateLegalPDF({
      title: generatedDoc.title,
      subtitle: 'AI Legal Document Generator',
      sections: [{ heading: generatedDoc.title, body: generatedDoc.content }],
      footer: 'AI-generated document template. Review with a qualified legal practitioner before official use.',
    });
  };

  const copyDoc = () => {
    if (!generatedDoc) return;
    navigator.clipboard.writeText(generatedDoc.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-graphite-950 overflow-hidden font-inter text-white/90">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-[10%] top-[10%] w-[40%] h-[40%] rounded-full bg-cyan-900/15 blur-[140px]" />
        <div className="absolute right-[10%] bottom-[20%] w-[35%] h-[35%] rounded-full bg-gold-900/15 blur-[120px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-10 pt-24 lg:pt-24 max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center sm:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale size={13} className="text-cyan-400" /> Automated Legal Drafting
          </div>
          <h1 className="text-4xl md:text-5xl font-playfair font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white/70 flex items-center justify-center sm:justify-start gap-4">
            <Briefcase size={36} className="text-cyan-400" /> AI Document Generator
          </h1>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-2xl font-light">
            Generate customized legal documents with Gemini AI — complaints, notices, RTI applications, affidavits, rental agreements, and more.
          </p>
        </motion.div>

        {/* Templates Grid */}
        <AnimatePresence mode="wait">
          {!selectedTemplate && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative"
            >
              {templateData.map((t, idx) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <TiltCard maxTilt={8}>
                    <button
                      onClick={() => selectTemplate(t)}
                      className="card-legal-doc p-6 text-left rounded-2xl w-full h-full flex flex-col cursor-pointer transition-all duration-300 hover:border-cyan-500/40 relative group"
                    >
                      <div className="flex items-start gap-4 mb-4 relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-500/40 transition-colors shadow-inner">
                          <FileText size={22} className="text-gray-300 group-hover:text-cyan-400 transition-colors" />
                        </div>
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/5 text-[10px] text-gray-400 mb-1 border border-white/5 font-semibold uppercase tracking-wider">
                            {t.category}
                          </span>
                          <h3 className="text-lg font-playfair font-semibold text-white group-hover:text-cyan-300 transition-colors">
                            {t.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 mb-6 flex-1 font-light leading-relaxed relative z-10">
                        {t.description}
                      </p>
                      <div className="relative z-10 flex items-center gap-2 text-xs text-cyan-400 group-hover:text-cyan-300 transition-colors mt-auto pt-4 border-t border-white/5 font-semibold">
                        <FilePlus size={14} /> Draft with Gemini AI
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Workspace: Form & Loading / Output */}
        <AnimatePresence>
          {selectedTemplate && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid lg:grid-cols-12 gap-8"
            >
              {/* Form Side */}
              <div className="lg:col-span-5 space-y-6">
                <TiltCard maxTilt={4}>
                  <div className="card-glass-3d rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="flex items-center justify-between mb-6 relative z-10 pb-4 border-b border-white/5">
                      <h2 className="text-lg font-playfair font-semibold text-white flex items-center gap-2.5">
                        <FileText size={20} className="text-cyan-400" /> 
                        {selectedTemplate.name}
                      </h2>
                      <button 
                        onClick={() => setSelectedTemplate(null)} 
                        className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                        title="Change Template"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="space-y-4 relative z-10">
                      {selectedTemplate.fields.map((field) => (
                        <div key={field}>
                          <label className="text-xs text-gray-400 mb-1.5 block font-semibold uppercase tracking-wider">
                            {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </label>
                          {field.toLowerCase().includes('details') || field.toLowerCase().includes('body') || field.toLowerCase().includes('description') || field.toLowerCase().includes('content') || field.toLowerCase().includes('required') ? (
                            <textarea
                              value={formData[field] || ''}
                              onChange={(e) => setFormData((p) => ({ ...p, [field]: e.target.value }))}
                              placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                              rows={3}
                              className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-all resize-none shadow-inner"
                            />
                          ) : (
                            <input
                              type="text"
                              value={formData[field] || ''}
                              onChange={(e) => setFormData((p) => ({ ...p, [field]: e.target.value }))}
                              placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                              className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-all shadow-inner"
                            />
                          )}
                        </div>
                      ))}

                      <AnimatePresence>
                        {error && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                            <div className="flex items-start gap-2 text-xs text-red-300 bg-red-950/30 border border-red-900/50 rounded-xl p-3 mt-2">
                              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                              <span>{error}</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <button 
                        onClick={handleGenerate} 
                        disabled={loading} 
                        className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-graphite-950 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
                      >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                        {loading ? 'Drafting...' : 'Generate Document'}
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </div>

              {/* Preview Side */}
              <div className="lg:col-span-7">
                {loading ? (
                  <div className="h-full min-h-[400px] card-glass-3d rounded-3xl flex flex-col items-center justify-center relative overflow-hidden text-center p-8">
                    <div className="relative w-16 h-16 mb-6">
                      <div className="absolute inset-0 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                      <div className="absolute inset-2 border-2 border-gold-400/40 border-b-transparent rounded-full animate-spin-reverse" />
                      <Sparkles size={20} className="absolute inset-0 m-auto text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-playfair font-semibold text-white mb-2">Gemini AI Legal Draftsman Active</h3>
                    <p className="text-sm text-gray-400 font-light">Formatting formal pleadings, citations, and verifications...</p>
                  </div>
                ) : generatedDoc ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card-legal-doc rounded-3xl p-6 md:p-8 h-full flex flex-col shadow-2xl relative"
                  >
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-4 border-b border-white/5 pb-6">
                      <h2 className="text-2xl font-playfair font-semibold text-white flex items-center gap-3">
                        <FileCheck size={24} className="text-emerald-400" /> 
                        Generated Output
                      </h2>
                      <div className="flex items-center gap-2">
                        <button onClick={copyDoc} className="bg-white/5 hover:bg-white/10 border border-white/10 py-2 px-3.5 rounded-lg text-xs font-semibold text-gray-200 flex items-center gap-1.5 transition-colors cursor-pointer">
                          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
                        </button>
                        <button onClick={downloadDoc} className="bg-white/5 hover:bg-white/10 border border-white/10 py-2 px-3.5 rounded-lg text-xs font-semibold text-gray-200 flex items-center gap-1.5 transition-colors cursor-pointer">
                          <Download size={14} /> TXT
                        </button>
                        <button onClick={downloadDocPDF} className="bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 py-2 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.15)]">
                          <Download size={14} /> PDF
                        </button>
                      </div>
                    </div>
                    
                    {/* Document Paper Look */}
                    <div className="flex-1 bg-black/40 border border-white/10 rounded-2xl p-6 md:p-8 max-h-[600px] overflow-y-auto shadow-inner relative">
                      <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-loose font-light">
                        {generatedDoc.content}
                      </pre>
                    </div>
                    
                    <div className="flex items-start gap-3 mt-6 p-4 rounded-xl bg-amber-950/20 border border-amber-900/30">
                      <AlertCircle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-200/80 leading-relaxed font-light">
                        This is an AI-generated document draft. Please review and consult a qualified legal practitioner before official use.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full min-h-[400px] card-glass-3d border-dashed rounded-3xl flex flex-col items-center justify-center text-gray-500 p-8 text-center">
                    <FileText size={48} className="mb-4 opacity-40 text-cyan-400" />
                    <p className="text-sm">Complete required template fields to generate official pleading draft</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
