const mongoose = require('mongoose');

const interactionLogSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    type: {
        type: String,
        enum: ['automated_check_in', 'emergency_call', 'family_outgoing'],
        default: 'automated_check_in',
    },
    transcript: {
        type: String,
    },
    mood: {
        type: String,
        enum: ['happy', 'neutral', 'sad', 'agitated', 'confused'],
    },
    status: {
        type: String,
        enum: ['safe', 'needs_attention', 'high_risk'],
    },
    responses: [{
        question: String,
        answer: String,
    }],
});

module.exports = mongoose.model('InteractionLog', interactionLogSchema);
