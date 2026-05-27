const express = require('express');
const router = express.Router();
const twilio = require('twilio');
const { initiateCheckInCall } = require('../services/voiceService');
const { analyzeCheckInResponse } = require('../services/aiService');
const InteractionLog = require('../models/InteractionLog');
const WellnessMetric = require('../models/WellnessMetric');

// TwiML for Check-in Call
router.post('/twiml/check-in/:userId', (req, res) => {
    const twiml = new twilio.twiml.VoiceResponse();
    const gather = twiml.gather({
        input: 'speech',
        action: `/api/voice/process-check-in/${req.params.userId}`,
        speechTimeout: 'auto',
    });
    gather.say("Hello, this is your AI wellness assistant. How are you feeling today?");

    twiml.say("We didn't hear anything. We will try calling again later. Goodbye.");
    res.type('text/xml');
    res.send(twiml.toString());
});

// Process Speech Input
router.post('/process-check-in/:userId', async (req, res) => {
    const { SpeechResult } = req.body;
    const { userId } = req.params;

    console.log(`Received speech from User ${userId}: ${SpeechResult}`);

    // 1. Analyze with AI
    const analysis = await analyzeCheckInResponse(SpeechResult || "No response");

    // 2. Save Interaction Log
    await InteractionLog.create({
        userId,
        transcript: analysis.transcript,
        mood: analysis.mood,
        status: analysis.status,
        responses: [{ question: "How are you feeling today?", answer: SpeechResult }]
    });

    // 3. Update Wellness Metric (Simplified logic)
    await WellnessMetric.create({
        userId,
        score: analysis.score,
        riskLevel: analysis.status === 'high_risk' ? 'high' : (analysis.status === 'needs_attention' ? 'medium' : 'low'),
        notes: `Voice check-in analysis: ${analysis.status}`
    });

    // 4. Emit Socket Event for real-time update
    const io = req.app.get('socketio');
    if (io) {
        io.emit('dashboard_update', { userId });
        if (analysis.status === 'high_risk' || analysis.status === 'needs_attention') {
            io.emit('new_alert', {
                userId,
                status: analysis.status,
                message: analysis.status === 'high_risk' ? 'High alert! Fall or danger detected.' : 'Warning: Mood suggests distress.',
                timestamp: new Date()
            });
        }
    }

    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say("Thank you for sharing. Have a wonderful day. Goodbye.");
    res.type('text/xml');
    res.send(twiml.toString());
});

// Trigger a call manually (for Testing)
router.post('/trigger-test/:userId', async (req, res) => {
    try {
        const result = await initiateCheckInCall('+1234567890', req.params.userId);
        res.json({ message: 'Call initiated', result });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
