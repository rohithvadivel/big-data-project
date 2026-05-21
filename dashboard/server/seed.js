/**
 * Database Seeder Script
 * Seeds MongoDB with analysis results from the JSON file
 */
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_bigdata';

const AnalysisSchema = new mongoose.Schema({
    type: { type: String, required: true, index: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    createdAt: { type: Date, default: Date.now },
    metadata: {
        totalRecords: Number,
        dataRange: String,
        lastUpdated: Date
    }
});

const Analysis = mongoose.model('Analysis', AnalysisSchema);

async function seed() {
    console.log('🌱 Seeding database...');

    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✓ Connected to MongoDB');

        const filePath = path.join(__dirname, 'seed_data', 'analysis_results.json');
        if (!fs.existsSync(filePath)) {
            console.log('✗ No analysis_results.json found. Run the analysis pipeline first.');
            process.exit(1);
        }

        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        // Clear existing
        await Analysis.deleteMany({});
        console.log('✓ Cleared existing data');

        // Insert each type
        const types = ['sales', 'customers', 'products', 'geographic', 'payments', 'timeseries'];
        for (const type of types) {
            if (data[type]) {
                await Analysis.create({
                    type,
                    data: data[type],
                    metadata: {
                        totalRecords: 100000,
                        dataRange: '2024-01-01 to 2025-12-31',
                        lastUpdated: new Date()
                    }
                });
                console.log(`  ✓ Seeded: ${type}`);
            }
        }

        console.log('\n✅ Database seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('✗ Seeding failed:', err.message);
        process.exit(1);
    }
}

seed();
