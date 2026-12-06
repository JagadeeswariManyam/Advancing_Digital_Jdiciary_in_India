const { getEvaluationMetrics } = require('../services/evaluationService');

async function getMetrics(req, res) {
  try {
    res.json(await getEvaluationMetrics());
  } catch (error) {
    console.error('Evaluation metrics error:', error);
    res.status(500).json({ error: 'Failed to load evaluation metrics' });
  }
}

module.exports = { getMetrics };
