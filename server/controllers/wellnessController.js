const WellnessMetric = require('../models/WellnessMetric');
const InteractionLog = require('../models/InteractionLog');

/**
 * @desc    Get all wellness metrics for the logged-in user
 * @route   GET /api/wellness/metrics
 * @access  Private
 */
exports.getWellnessMetrics = async (req, res) => {
    try {
        const metrics = await WellnessMetric.find({ userId: req.user._id })
            .sort({ date: -1 })
            .limit(30);
        res.json(metrics);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch wellness metrics',
            error: error.message
        });
    }
};

/**
 * @desc    Get recent interaction logs for the logged-in user
 * @route   GET /api/wellness/logs
 * @access  Private
 */
exports.getInteractionLogs = async (req, res) => {
    try {
        const logs = await InteractionLog.find({ userId: req.user._id })
            .sort({ timestamp: -1 })
            .limit(10);
        res.json(logs);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch interaction logs',
            error: error.message
        });
    }
};

/**
 * @desc    Add a new wellness metric entry
 * @route   POST /api/wellness/metrics
 * @access  Private
 */
exports.addWellnessMetric = async (req, res) => {
    const { score, factors, riskLevel, notes } = req.body;

    if (score === undefined) {
        return res.status(400).json({ success: false, message: 'Score is required' });
    }

    try {
        const metric = await WellnessMetric.create({
            userId: req.user._id,
            score,
            factors,
            riskLevel: riskLevel || 'low',
            notes,
        });
        res.status(201).json(metric);
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid wellness data provided',
            error: error.message
        });
    }
};
