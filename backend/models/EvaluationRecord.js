const mongoose = require('mongoose');

const evaluationRecordSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  query: { type: String, required: true, select: false },
  category: String,
  retrievedDocuments: [{
    documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'KnowledgeBase' },
    title: String,
    category: String,
    score: Number,
    excerpt: String
  }],
  retrievalScore: Number,
  contextCount: { type: Number, default: 0 },
  relevantContextFound: { type: Boolean, default: false },
  response: { type: String, required: true, select: false },
  citations: [String],
  citationCount: { type: Number, default: 0 },
  grounded: Boolean,
  groundednessEstimate: { type: Boolean, default: true },
  latencyMs: { type: Number, required: true },
  model: String,
  language: String
}, { timestamps: true });

evaluationRecordSchema.index({ createdAt: -1 });
evaluationRecordSchema.index({ category: 1, createdAt: -1 });

module.exports = mongoose.model('EvaluationRecord', evaluationRecordSchema);
