const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { spawn } = require('child_process');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const kafkaProducer = require('./kafkaProducer');
const kafkaConsumer = require('./kafkaConsumer');

// Project root (two levels up from server/)
const PROJECT_ROOT = path.join(__dirname, '..', '..');
const DATA_RAW_DIR = path.join(PROJECT_ROOT, 'data', 'raw');
const PROGRESS_FILE = path.join(PROJECT_ROOT, 'data', 'pipeline_progress.json');
const GENERATE_PROGRESS_FILE = path.join(PROJECT_ROOT, 'data', 'generate_progress.json');
const DATA_META_FILE = path.join(PROJECT_ROOT, 'data', 'dataset_meta.json');

// Ensure data directory exists
fs.mkdirSync(DATA_RAW_DIR, { recursive: true });

// Multer configuration for file uploads (max 500MB)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        fs.mkdirSync(DATA_RAW_DIR, { recursive: true });
        cb(null, DATA_RAW_DIR);
    },
    filename: (req, file, cb) => {
        cb(null, 'transacti































































































































































































































































































































































































































































    try {
        console.log('[API] Stopping Kafka Producer...');
        await kafkaProducer.stop();
        
        console.log('[API] Stopping Kafka Consumer...');
        await kafkaConsumer.stop();
        
        res.json({ message: 'Kafka services stopped successfully' });
    } catch (err) {
        console.error('[API] Error stopping Kafka:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// GET /api/kafka/status - Check Kafka status
app.get('/api/kafka/status', (req, res) => {
    res.json({
        producer: kafkaProducer.getStats(),
        consumer: kafkaConsumer.getStats()
    });
});

// GET /api/realtime - Get latest aggregated real-time metrics
app.get('/api/realtime', (req, res) => {
    res.json(kafkaConsumer.getMetrics());
});

// GET /api/realtime/transactions - Get last 50 raw transactions
app.get('/api/realtime/transactions', (req, res) => {
    res.json(kafkaConsumer.getTransactionsBuffer());
});

// Clean shutdown handlers
const shutdown = async () => {
    console.log('\nShutting down Kafka services...');
    try {
        await kafkaProducer.stop();
        await kafkaConsumer.stop();
    } catch (e) { }
    process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.listen(PORT, () => {
    console.log(`\n🚀 E-Commerce BigData API Server (Socket.IO Enabled)`);
    console.log(`   Port: ${PORT}`);
    console.log(`   MongoDB: ${MONGODB_URI}`);
    console.log(`   API: http://localhost:${PORT}/api/overview`);
    console.log(`   Upload: POST http://localhost:${PORT}/api/upload`);
    console.log('');
});
