const mongoose = require('mongoose');

const wellnessMetricSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    score: {
        type: Number,
        min: 0,
        max: 100,
    },
    factors: {
        physical: Number,
        emotional: Number,
        social: Number,
        cognitive: Number,
    },
    riskLevel: {
        type: String,
        enum: ['low', 'medium', 'high'],
    },
    notes: String,
});

module.exports = mongoose.model('WellnessMetric', wellnessMetricSchema);
