const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = accountSid && authToken && accountSid !== 'your_twilio_sid' ? twilio(accountSid, authToken) : null;

/**
 * Initiates an outgoing call to the user.
 * For production, this calls a real phone number.
 */
exports.initiateCheckInCall = async (phoneNumber, userId) => {
    if (!client) {
        console.log(`[MOCK CALL] Calling ${phoneNumber} for User ${userId}...`);
        return { sid: 'mock_call_sid_' + Date.now(), status: 'initiated' };
    }

    try {
        const call = await client.calls.create({
            url: `${process.env.BASE_URL || 'http://localhost:5001'}/api/voice/twiml/check-in/${userId}`,
            to: phoneNumber,
            from: process.env.TWILIO_PHONE_NUMBER,
        });
        return call;
    } catch (error) {
        console.error('Twilio Call Error:', error);
        throw error;
    }
};
