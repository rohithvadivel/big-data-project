// dashboard/server/kafkaConsumer.js
const { Kafka } = require('kafkajs');
const mongoose = require('mongoose');

// Configure Kafka Client
const kafka = new Kafka({
  clientId: 'ecommerce-consumer',
  brokers: ['localhost:9092']
});

const consumer = kafka.consumer({ groupId: 'ecommerce-realtime-group' });

// Configuration
const TOPIC = 'ecommerce-transactions';
let isRunning = false;
let ioInstance = null; // Socket.IO server reference
let flushInterval = null;

// Statistics
let stats = {
  consumedCount: 0,
  errorsCount: 0,
  lastConsumedEvent: null,
  status: 'stopped'
};

// --- In-Memory Rolling Aggregations ---
let metrics = {
  totalRevenue: 0,
  totalOrders: 0,
  avgOrderValue: 0,
  ordersPerMinute: 0,
  revenueByCategory: {},
  revenueByRegion: {},
  ordersByPayment: {},
  topProducts: {},
  hourlyOrders: {},
  updatedAt: null
};

// Scrolling buffer of last 50 transactions
const MAX_BUFFER_SIZE = 50;
let transactionBuffer = [];

// Track order rate
let ordersInLastMinute = 0;
let rateInterval = null;

// MongoDB Schema for Real-Time Metrics
const RealtimeMetricSchema = new mongoose.Schema({
  _id: { type: String, default: 'realtime_dashboard' },
  data: mongoose.Schema.Types.Mixed,
  updatedAt: { type: Date, default: Date.now }
}, { versionKey: false });

let RealtimeMetric;
try {
  RealtimeMetric = mongoose.model('RealtimeMetric');
} catch (erro




























































































































































































      }
    }, 2000);

    // 5. Start Orders-Per-Minute rate calculator
    rateInterval = setInterval(() => {
      metrics.ordersPerMinute = ordersInLastMinute;
      ordersInLastMinute = 0; // reset
    }, 60000);

  } catch (error) {
    console.error('[Kafka Consumer] Consumer start failed:', error.message);
    stats.status = 'failed';
    stats.errorsCount++;
    isRunning = false;
    throw error;
  }
}

// Stop Kafka Consumer
async function stop() {
  if (!isRunning) return;
  
  console.log('[Kafka Consumer] Stopping consumer...');
  stats.status = 'stopping';

  if (flushInterval) {
    clearInterval(flushInterval);
    flushInterval = null;
  }
  if (rateInterval) {
    clearInterval(rateInterval);
    rateInterval = null;
  }

  try {
    // Save final metrics to DB
    await saveMetricsToDb();
    await consumer.disconnect();
    console.log('[Kafka Consumer] Consumer stopped.');
  } catch (error) {
    console.error('[Kafka Consumer] Disconnect error:', error.message);
  }

  isRunning = false;
  ioInstance = null;
  stats.status = 'stopped';
}

function getStats() {
  return stats;
}

function getMetrics() {
  // Sort top products as array before returning
  const topProductsArray = Object.values(metrics.topProducts)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10);

  return {
    ...metrics,
    topProducts: topProductsArray
  };
}

function getTransactionsBuffer() {
  return transactionBuffer;
}

module.exports = {
  start,
  stop,
  getStats,
  getMetrics,
  getTransactionsBuffer
};
