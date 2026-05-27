const { analyzeCheckInResponse } = require('../services/aiService');

describe('AI Service - Wellness Analysis', () => {
    test('should classify fallback or danger transcripts as high_risk', async () => {
        const transcript = "I fell down and my leg is bleeding, help me!";
        const result = await analyzeCheckInResponse(transcript);

        expect(result.status).toBe('high_risk');
        expect(result.score).toBeLessThan(50);
    });

    test('should classify sadness or loneliness as needs_attention', async () => {
        const transcript = "I feel very lonely and sad today.";
        const result = await analyzeCheckInResponse(transcript);

        expect(result.status).toBe('needs_attention');
        expect(result.mood).toBe('sad');
    });

    test('should classify positive responses as safe', async () => {
        const transcript = "I am feeling great today, I went for a walk.";
        const result = await analyzeCheckInResponse(transcript);

        expect(result.status).toBe('safe');
        expect(result.mood).toBe('happy');
    });
});
