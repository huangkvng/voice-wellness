const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');
const voiceRoutes = require('../routes/voiceRoutes');

// Mock dependencies
jest.mock('../services/voiceService');
jest.mock('../models/User');
jest.mock('../models/InteractionLog');
jest.mock('../models/WellnessMetric');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use('/api/voice', voiceRoutes);

describe('Voice Routes - Integration', () => {
    test('POST /api/voice/twiml/check-in/:userId should return valid TwiML', async () => {
        const response = await request(app)
            .post('/api/voice/twiml/check-in/123');

        expect(response.statusCode).toBe(200);
        expect(response.type).toBe('text/xml');
        expect(response.text).toContain('<Gather');
        expect(response.text).toContain('How are you feeling today?');
    });

    test('POST /api/voice/process-check-in/:userId should return closing TwiML', async () => {
        const response = await request(app)
            .post('/api/voice/process-check-in/123')
            .send({ SpeechResult: 'I am doing well' });

        expect(response.statusCode).toBe(200);
        expect(response.type).toBe('text/xml');
        expect(response.text).toContain('Thank you for sharing');
    });
});
