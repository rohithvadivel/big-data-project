// dashboard/server/kafkaProducer.js
const { Kafka } = require('kafkajs');
const axios = require('axios');

// Configure Kafka Client
const kafka = new Kafka({
  clientId: 'ecommerce-producer',
  brokers: ['localhost:9092']
});

const producer = kafka.producer();
const admin = kafka.admin();

// Configuration
const TOPIC = 'ecommerce-transactions';
let isRunning = false;
let producerInterval = null;
let stats = {
  producedCount: 0,
  apiPollsCount: 0,
  errorsCount: 0,
  lastProducedEvent: null,
  status: 'stopped'
};

// Local cache of DummyJSON products, users
let cachedProducts = [];
let cachedUsers = [];

// Indian Cities Reference Data (matching historical dataset)
const CITIES = [
  { name: "Mumbai", state: "Maharashtra", region: "West" },
  { name: "Delhi", state: "Delhi", region: "North" },
  { name: "Bangalore", state: "Karnataka", region: "South" },
  { name: "Hyderabad", state: "Telangana", region: "South" },
  { name: "Chennai", state: "Tamil Nadu", region: "South" },
  { name: "Kolkata", state: "West Bengal", region: "East" },
  { name: "Pune", state: "Maharashtra", region: "West" },
  { name: "Ahmedabad", state: "Gujarat", region: "West" },
  { name: "Jaipur", state: "Rajasthan", region: "North" },
  { name: "Lucknow", state: "Uttar Pradesh", region: "North" },
  { name: "Chandigarh", state: "Punjab", region: "North" },
  { name: "Indore", state: "Madhya Pradesh", region: "Central" },
  { name: "Bhopal"





























































































































































































































        await producer.send({
          topic: TOPIC,
          messages: [{ value: JSON.stringify(event) }]
        });
        
        stats.producedCount++;
        stats.lastProducedEvent = event;
        // Print progress
        if (stats.producedCount % 10 === 0) {
          console.log(`[Kafka Producer] Sent ${stats.producedCount} transaction events.`);
        }
      } catch (err) {
        console.error('[Kafka Producer] Send error:', err.message);
        stats.errorsCount++;
      }
    }, intervalMs);

    // Attach local references for cleanup
    producerInterval._apiPoll = apiPollInterval;
    
  } catch (error) {
    console.error('[Kafka Producer] Connection failed:', error.message);
    stats.status = 'failed';
    stats.errorsCount++;
    isRunning = false;
    throw error;
  }
}

// Stop Kafka Producer
async function stop() {
  if (!isRunning) return;
  
  console.log('[Kafka Producer] Stopping producer...');
  stats.status = 'stopping';
  
  if (producerInterval) {
    clearInterval(producerInterval);
    if (producerInterval._apiPoll) {
      clearInterval(producerInterval._apiPoll);
    }
    producerInterval = null;
  }
  
  try {
    await producer.disconnect();
    console.log('[Kafka Producer] Producer stopped.');
  } catch (error) {
    console.error('[Kafka Producer] Disconnect error:', error.message);
  }
  
  isRunning = false;
  stats.status = 'stopped';
}

function getStats() {
  return {
    ...stats,
    cache: {
      products: cachedProducts.length,
      users: cachedUsers.length
    }
  };
}

module.exports = {
  start,
  stop,
  getStats
};
