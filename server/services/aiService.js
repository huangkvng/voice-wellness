const { OpenAI } = require('openai');
const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey && apiKey !== 'your_openai_key' ? new OpenAI({ apiKey }) : null;

/**
 * Analyzes a transcript from a wellness check-in call.
 * Returns risk level, mood, and score adjustment.
 */
exports.analyzeCheckInResponse = async (transcript) => {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_key') {
        console.log('OpenAI API Key missing, using mock analysis logic.');
        return mockAnalysis(transcript);
    }

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are a wellness assistant for elderly care. Analyze the user's response to a wellness check-in. Categorize the status as 'safe', 'needs_attention', or 'high_risk'. Detect the mood (happy, neutral, sad, agitated, confused). Estimate a wellness score from 0-100. Provide JSON output only."
                },
                {
                    role: "user",
                    content: `User response: "${transcript}"`
                }
            ],
            response_format: { type: "json_object" }
        });

        const result = JSON.parse(response.choices[0].message.content);
        return {
            status: result.status || 'safe',
            mood: result.mood || 'neutral',
            score: result.score || 90,
            transcript
        };
    } catch (error) {
        console.error('OpenAI Analysis Error:', error);
        return mockAnalysis(transcript);
    }
};

const mockAnalysis = (transcript) => {
    const lower = transcript.toLowerCase();
    let status = 'safe';
    let mood = 'neutral';
    let score = 90;

    if (lower.includes('pain') || lower.includes('fall') || lower.includes('help') || lower.includes('hurt') ||
        lower.includes('ngã') || lower.includes('đau') || lower.includes('cứu') || lower.includes('nguy kịch')) {
        status = 'high_risk';
        mood = 'agitated';
        score = 30;
    } else if (lower.includes('tired') || lower.includes('sad') || lower.includes('lonely') ||
        lower.includes('mệt') || lower.includes('buồn') || lower.includes('cô đơn')) {
        status = 'needs_attention';
        mood = 'sad';
        score = 65;
    } else if (lower.includes('good') || lower.includes('happy') || lower.includes('well') || lower.includes('great') ||
        lower.includes('khỏe') || lower.includes('vui') || lower.includes('tốt')) {
        status = 'safe';
        mood = 'happy';
        score = 95;
    }

    return { status, mood, score, transcript };
};
