const EvaluationRecord = require('../models/EvaluationRecord');

const percentage = (numerator, denominator) => (
  denominator ? Number(((numerator / denominator) * 100).toFixed(1)) : null
);

async function recordEvaluation(record) {
  try {
    await EvaluationRecord.create(record);
  } catch (error) {
    console.error('Evaluation record error:', error);
  }
}

async function getEvaluationMetrics() {
  const [summary] = await EvaluationRecord.aggregate([
    {
      $group: {
        _id: null,
        count: { $sum: 1 },
        retrievalSuccesses: { $sum: { $cond: ['$relevantContextFound', 1, 0] } },
        citationResponses: { $sum: { $cond: [{ $gt: ['$citationCount', 0] }, 1, 0] } },
        groundedResponses: { $sum: { $cond: [{ $eq: ['$grounded', true] }, 1, 0] } },
        latencyTotal: { $sum: '$latencyMs' }
      }
    }
  ]);

  const [monthly, categories] = await Promise.all([
    EvaluationRecord.aggregate([
      { $sort: { createdAt: 1 } },
      { $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        monthDate: { $first: '$createdAt' },
        count: { $sum: 1 },
        retrieval: { $avg: { $cond: ['$relevantContextFound', 100, 0] } },
        grounded: { $avg: { $cond: [{ $eq: ['$grounded', true] }, 100, 0] } }
      } },
      { $sort: { monthDate: 1 } },
      { $limit: 12 }
    ]),
    EvaluationRecord.aggregate([
      { $match: { category: { $nin: [null, ''] } } },
      { $group: {
        _id: '$category',
        count: { $sum: 1 },
        relevance: { $avg: { $cond: ['$relevantContextFound', 100, 0] } }
      } },
      { $sort: { count: -1 } },
      { $limit: 12 }
    ])
  ]);

  const count = summary?.count || 0;
  return {
    count,
    metrics: {
      retrievalSuccessRate: percentage(summary?.retrievalSuccesses || 0, count),
      citationCoverage: percentage(summary?.citationResponses || 0, count),
      groundedResponseRate: percentage(summary?.groundedResponses || 0, count),
      unsupportedClaimRate: summary ? percentage(count - (summary.groundedResponses || 0), count) : null,
      averageLatencyMs: count ? Math.round(summary.latencyTotal / count) : null,
      knowledgeBaseUsageRate: percentage(summary?.retrievalSuccesses || 0, count),
      humanEvaluationScore: null,
      accuracy: null,
      precision: null,
      recall: null,
      f1: null,
      citationAccuracy: null,
      translationAccuracy: null,
      voiceRecognition: null,
      legalReliability: null
    },
    monthlyTrend: monthly.map(item => ({
      month: item.monthDate.toLocaleString('en-US', { month: 'short' }),
      accuracy: null,
      f1: null,
      retrieval: Number(item.retrieval.toFixed(1)),
      grounded: Number(item.grounded.toFixed(1)),
      count: item.count
    })),
    categories: categories.map(item => ({
      label: item._id,
      value: Number(item.relevance.toFixed(1)),
      count: item.count
    }))
  };
}

module.exports = { recordEvaluation, getEvaluationMetrics };
