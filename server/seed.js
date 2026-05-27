const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const WellnessMetric = require('./models/WellnessMetric');
const InteractionLog = require('./models/InteractionLog');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany();
        await WellnessMetric.deleteMany();
        await InteractionLog.deleteMany();

        // Create a demo user
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);
        const user = await User.create({
            name: 'Huang K.',
            email: 'demo@example.com',
            password: hashedPassword,
            role: 'family',
        });

        // Create random wellness metrics for last 30 days
        const metrics = [];
        for (let i = 0; i < 30; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            metrics.push({
                userId: user._id,
                date,
                score: Math.floor(Math.random() * (95 - 75 + 1)) + 75,
                riskLevel: 'low'
            });
        }
        await WellnessMetric.insertMany(metrics);

        // Create some interaction logs
        const logs = [
            {
                userId: user._id,
                type: 'automated_check_in',
                transcript: 'I am doing well today, thank you.',
                mood: 'happy',
                status: 'safe',
                timestamp: new Date()
            },
            {
                userId: user._id,
                type: 'automated_check_in',
                transcript: 'I feel a bit tired but okay.',
                mood: 'neutral',
                status: 'needs_attention',
                timestamp: new Date(Date.now() - 3600000 * 24)
            }
        ];
        await InteractionLog.insertMany(logs);

        console.log('Data seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
