const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const evaluationController = require('../controllers/evaluationController');

router.get('/metrics', auth, evaluationController.getMetrics);

module.exports = router;
