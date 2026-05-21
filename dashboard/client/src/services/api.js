import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
    baseURL: API_BASE,
    timeout: 10000,
});

// Long-running operations need extended timeout
const longApi = axios.create({
    baseURL: API_BASE,
    timeout: 300000, // 5 minutes for large file uploads
});

// Existing analysis endpoints
export const fetchOverview = () => api.get('/overview').then(res => res.data);
export const fetchSales = () => api.get('/sales').then(res => res.data);
export const fetchCustomers = () => api.get('/customers').then(res => res.data);
export const fetchProducts = () => api.get('/products').then(res => res.data);
export const fetchGeographic = () => api.get('/geographic').then(res => res.data);
export const fetchPayments = () => api.get('/payments').then(res => res.data);
export const fetchTimeseries = () => api.get('/timeseries').then(res => res.data);
export const fetchAllData = () => api.get('/all').then(res => res.data);
export const seedDatabase = () => api.post('/seed').then(res => res.data);

// Upload & pipeline endpoints
export const uploadFile = (file, onProgress) => {
    const formData = new FormData();
    formData.append('file', file);
    return longApi.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
            if (onProgress && e.total) {
                onProgress(Math.round((e.loaded * 100) / e.total));
            }
        }
    }).then(res => res.data);
};

export const triggerAnalysis = () => api.post('/analyze').then(res => res.data);
export const getPipelineStatus = () => api.get('/pipeline-status').then(res => res.data);
export const generateSample = (count = 500000) => api.get(`/generate-sample?count=${count}`).then(res => res.data);
export const getGenerateStatus = () => api.get('/generate-status').then(res => res.data);
export const getDataInfo = () => api.get('/data-info').then(res => res.data);

// Kafka & Real-Time Analytics
export const startKafka = (interval = 2000) => api.post('/kafka/start', { interval }).then(res => res.data);
export const stopKafka = () => api.post('/kafka/stop').then(res => res.data);
export const getKafkaStatus = () => api.get('/kafka/status').then(res => res.data);
export const getRealtimeData = () => api.get('/realtime').then(res => res.data);
export const getRealtimeTransactions = () => api.get('/realtime/transactions').then(res => res.data);

export default api;
