const ai = require('./aiService');
const KnowledgeBase = require('../models/KnowledgeBase');
const { generateContent, generateStructuredResponse, languageInstructions } = ai;

async function retrieveKnowledge(question, limit = 5) {
  const documents = await KnowledgeBase.find({
    isPublished: true,
    $text: { $search: question }
  })
    .select({ title: 1, category: 1, content: 1, summary: 1, sections: 1, articles: 1, score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' } })
    .limit(limit)
    .lean();

  return documents.map((document) => ({
    documentId: document._id,
    title: document.title,
    category: document.category,
    score: document.score || 0,
    excerpt: (document.summary || document.content || '').substring(0, 4000),
    sections: document.sections || [],
    articles: document.articles || []
  }));
}

function estimateGroundedness(answer, documents) {
  if (!documents.length || !answer) return false;
  const answerTerms = new Set((answer.toLowerCase().match(/[a-z0-9]{4,}/g) || []));
  const contextTerms = new Set((documents.map(document => document.excerpt).join(' ').toLowerCase().match(/[a-z0-9]{4,}/g) || []));
  const overlap = [...answerTerms].filter(term => contextTerms.has(term)).length;
  return answerTerms.size > 0 && overlap / answerTerms.size >= 0.15;
}

async function processChatQuery(message, language = 'en', conversationHistory = []) {
  const retrievedDocuments = await retrieveKnowledge(message);
  const knowledgeContext = retrievedDocuments.length > 0
    ? `\n\nVerified Knowledge Base context:\n${retrievedDocuments.map((document, index) => `[${index + 1}] ${document.title} (${document.category})\n${document.excerpt}`).join('\n\n')}`
    : '\n\nNo matching Knowledge Base context was found. Do not present unsupported legal claims as verified facts.';
  const historyContext = conversationHistory.length > 0
    ? `\n\nPrevious conversation:\n${conversationHistory.slice(-5).map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n')}`
    : '';

  const prompt = `You are an AI Legal Assistant specialized in Indian law. You help users with legal questions about Indian Constitution, IPC, civil law, criminal law, consumer rights, family law, property law, labor law, cyber law, and other Indian legal matters.

${conversationHistory.length > 0 ? historyContext : ''}

User Query: "${message}"
${knowledgeContext}

Provide a comprehensive legal response. Include relevant acts, sections, legal rights, and practical guidance.

Respond with a JSON object containing:
{
  "answer": "Clear explanation of the legal topic",
  "structured": {
    "relevantActs": ["List of relevant acts"],
    "relevantSections": ["List of relevant sections"],
    "legalRights": ["List of applicable legal rights"],
    "filingProcedure": ["Step-by-step procedure if applicable"],
    "requiredDocuments": ["Documents needed if applicable"],
    "courtToApproach": "Which court to approach",
    "governmentDepartment": "Relevant government department",
    "estimatedTimeline": "Expected timeline",
    "suggestedNextSteps": ["Recommended actions"],
    "mediationPossibility": "Whether mediation is possible",
    "recommendations": {
      "relatedActs": ["Related acts to explore"],
      "relatedSections": ["Related sections"],
      "relatedLegalTopics": ["Related topics"],
      "relatedCourtProcedures": ["Related procedures"]
    },
    "disclaimer": "Always include a disclaimer that this is AI-generated and not legal advice"
  }
}`;

  const response = await generateStructuredResponse(prompt, language);
  return {
    ...response,
    evaluation: {
      retrievedDocuments,
      grounded: estimateGroundedness(response.answer, retrievedDocuments),
      citations: response.citations || response.structured?.relevantActs || [],
      category: retrievedDocuments[0]?.category || null
    }
  };
}

async function summarizeJudgment(documentContent, language = 'en') {
  const prompt = `You are a legal expert specializing in Indian court judgments. Summarize the following judgment document.

Document Content:
"""
${documentContent.substring(0, 50000)}
"""

Analyze and provide a structured summary. Respond with a JSON object containing:
{
  "caseTitle": "Full case title with citation",
  "court": "Court name",
  "date": "Judgment date",
  "facts": "Summary of facts of the case",
  "issues": "Legal issues framed",
  "arguments": "Key arguments presented",
  "evidence": "Important evidence mentioned",
  "reasoning": "Court's reasoning",
  "applicableLaws": ["List of acts/sections applied"],
  "courtDecision": "The decision/order",
  "judgmentOutcome": "Final outcome",
  "importantCitations": ["Key case citations"],
  "recommendations": {
    "relatedActs": ["Related acts"],
    "relatedSections": ["Related sections"],
    "relatedLegalTopics": ["Related legal topics"],
    "relatedCourtProcedures": ["Related procedures"]
  }
}`;

  return generateStructuredResponse(prompt, language);
}

async function analyzeCaseFiling(scenario, category, language, userName) {
  const prompt = `You are an expert in Indian law and case filing procedures. Analyze the following legal scenario and provide comprehensive guidance.

User's Legal Scenario: "${scenario}"
Category: ${category}
${userName ? `User Name: ${userName}` : ''}

Provide a detailed analysis and response as a JSON object:
{
  "caseCategory": "Detected specific legal category",
  "applicableLaws": ["List of applicable laws"],
  "applicableActs": ["List of applicable acts"],
  "applicableSections": ["List of specific sections"],
  "legalRights": ["User's legal rights in this situation"],
  "requiredDocuments": ["Documents needed to file"],
  "evidenceRequired": ["Evidence to gather"],
  "courtToApproach": "Which court to approach",
  "governmentDepartment": "Relevant government department/contact",
  "courtFees": "Estimated court fees",
  "expectedTimeline": "Expected timeline for resolution",
  "filingProcedure": ["Step-by-step filing procedure"],
  "alternativeRemedies": ["Alternative legal remedies"],
  "mediationSuggestions": "Mediation possibilities and suggestions",
  "draftComplaint": "Generate a draft complaint document (formal legal language)",
  "draftLegalNotice": "Generate a draft legal notice if applicable",
  "checklistBeforeFiling": ["Checklist items before filing"],
  "recommendations": {
    "relatedActs": ["Related acts to study"],
    "relatedSections": ["Related sections"],
    "relatedLegalTopics": ["Related legal topics"],
    "relatedCourtProcedures": ["Related court procedures"]
  },
  "disclaimer": "Include disclaimer about AI-generated content"
}`;

  return generateStructuredResponse(prompt, language);
}

async function searchKnowledgeBase(question, language = 'en') {
  const retrievedDocuments = await retrieveKnowledge(question);
  const knowledgeContext = retrievedDocuments.length > 0
    ? `\n\nKnowledge Base context:\n${retrievedDocuments.map((document, index) => `[${index + 1}] ${document.title} (${document.category})\n${document.excerpt}`).join('\n\n')}`
    : '\n\nNo matching Knowledge Base context was found.';
  const prompt = `You are a legal knowledge assistant for Indian law. Answer the following question comprehensively.

Question: "${question}"
${knowledgeContext}

Provide a detailed answer with proper legal references. Respond as a JSON object:
{
  "answer": "Comprehensive answer explaining the legal concept",
  "citations": ["Legal citations and references"],
  "relatedTopics": ["Related legal topics"],
  "recommendations": {
    "relatedActs": ["Relevant acts"],
    "relatedSections": ["Relevant sections"],
    "relatedLegalTopics": ["Related topics"],
    "relatedCourtProcedures": ["Related procedures"]
  }
}`;

  const response = await generateStructuredResponse(prompt, language);
  return {
    ...response,
    evaluation: {
      retrievedDocuments,
      grounded: estimateGroundedness(response.answer, retrievedDocuments),
      citations: response.citations || [],
      category: retrievedDocuments[0]?.category || null
    }
  };
}

async function generateLegalDocument(documentType, details, language = 'en') {
  const prompt = `You are a legal document drafting expert for Indian law. Generate a professional ${documentType}.

Details provided:
${JSON.stringify(details, null, 2)}

Generate a formal, legally sound document following Indian legal standards and formats. Include all necessary sections, parties, recitals, operative clauses, and execution format.`;

  return generateContent(prompt, language);
}

module.exports = {
  processChatQuery,
  summarizeJudgment,
  analyzeCaseFiling,
  searchKnowledgeBase,
  generateLegalDocument,
  retrieveKnowledge
};
