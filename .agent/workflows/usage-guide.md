---
description: How to run and use the VoiceAI Wellness Assistant project
---

# VoiceAI Wellness Assistant - Usage Guide

Follow these steps to get the system up and running on your local machine.

## 1. Prerequisites
- **Node.js**: v20 or higher recommended.
- **MongoDB**: Ensure your local MongoDB service is running (`brew services start mongodb-community`).

## 2. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Update environment variables in `.env`:
   - `OPENAI_API_KEY`: For real AI analysis (defaults to mock logic if missing).
   - `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`: For real calls.
4. **Seed the database** (Crucial for first-time use):
   ```bash
   node seed.js
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   *The server will run on http://localhost:5001*

## 3. Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The dashboard will be available at http://localhost:5175*

## 4. How to Use
1. **Login**:
   - URL: [http://localhost:5175](http://localhost:5175)
   - Email: `demo@example.com`
   - Password: `password123`
2. **Explore Dashboard**:
   - View the **Wellness Score** and **Activity Level** based on seeded data.
   - Check the **Activity Timeline** for the last 30 days.
   - Read the **Recent Logs** for details of past AI check-ins.

## 5. Testing the Real-time Alerts
To see the system in action (simulated call completion):
1. Keep the Dashboard open in your browser.
2. Run the following `curl` command in your terminal (replace `67bd819a...` with your actual User ID from the DB, or use the one created by `seed.js`):
   ```bash
   # Note: You can find the User ID in the server logs after seeding
   curl -X POST http://localhost:5001/api/voice/process-check-in/[USER_ID] \
   -H "Content-Type: application/json" \
   -d '{"SpeechResult": "I feel very dizzy and I think I fell down"}'
   ```
3. **Observation**: 
   - A red **EMERGENCY ALERT** will instantly slide into the Dashboard.
   - The **Wellness Score** will update.
   - The **Activity Feed** will show the new transcript.
