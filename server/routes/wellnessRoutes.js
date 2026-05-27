const express = require('express');
const router = express.Router();
const { getWellnessMetrics, getInteractionLogs, addWellnessMetric } = require('../controllers/wellnessController');
const { protect } = require('../middleware/authMiddleware');

// All wellness routes require authentication
router.use(protect);

// @route   GET /api/wellness/metrics
router.get('/metrics', getWellnessMetrics);

// @route   GET /api/wellness/logs
router.get('/logs', getInteractionLogs);

// @route   POST /api/wellness/metrics
router.post('/metrics', addWellnessMetric);

module.exports = router;
