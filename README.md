# Voice Wellness

AI-Powered Elderly Care Check-in System — daily voice calls to seniors with AI conversation, sentiment analysis, and family alerts.

## Architecture
- `client/` — React frontend (family dashboard)
- `server/` — Node.js backend (Twilio voice calls, OpenAI conversation, MongoDB)

## Setup
```bash
cd server
cp .env.example .env  # fill in your keys
npm install
npm start

cd ../client
npm install
npm run dev
```

### Required env vars
- `MONGODB_URI` — local or Atlas connection string
- `JWT_SECRET` — random strong string for auth
- `TWILIO_ACCOUNT_SID` + `TWILIO_AUTH_TOKEN` — from https://console.twilio.com
- `OPENAI_API_KEY` — from https://platform.openai.com/api-keys
