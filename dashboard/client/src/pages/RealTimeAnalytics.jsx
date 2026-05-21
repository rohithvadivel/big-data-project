// dashboard/client/src/pages/RealTimeAnalytics.jsx
import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { Bar, Line, Doughnut, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { FiPlay, FiSquare, FiActivity, FiRefreshCw, FiGrid } from 'react-icons/fi';
import { 
  startKafka, stopKafka, getKafkaStatus, getRealtimeData, getRealtimeTransactions 
} from '../services/api';
import { 
  formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults 
} from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

function RealTimeAnalytics() {
  const [socketConnected, setSocketConnected] = useState(false);
  const [kafkaStatus, setKafkaStatus] = useState('stopped');
  const [intervalMs, setIntervalMs] = useState(2000);
  const [metrics, setMetrics] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    avgOrderValue: 0,
    ordersPerMinute: 0,
    revenueByCategory: {},
    revenueByRegion: {},
    ordersByPayment: {},
    topProducts: [],
    hourlyOrders: {}
  });
  const [transactions, setTransactions] = useState([]);
  const [recentRevenueTrend, setRecentRevenueTrend] = useState([]); // Buffer for scrolling line chart























































































































































































































































































































































































                    <td>{txn.order_date.split(' ')[1]}</td>
                    <td>{txn.customer_name}</td>
                    <td style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={txn.product_name}>{txn.product_name}</td>
                    <td>{txn.category}</td>
                    <td style={{ fontWeight: 600, color: '#10b981' }}>{formatCurrency(txn.total_amount)}</td>
                    <td>{txn.payment_method}</td>
                    <td>{txn.city}</td>
                    <td>
                      <span className={`status-badge-inline ${txn.order_status.toLowerCase()}`} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600, display: 'inline-block',
                        background: txn.order_status === 'Delivered' ? 'rgba(16,185,129,0.1)' : 
                                    txn.order_status === 'Cancelled' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)',
                        color: txn.order_status === 'Delivered' ? '#10b981' : 
                               txn.order_status === 'Cancelled' ? '#ef4444' : '#f59e0b'
                      }}>
                        {txn.order_status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
                    No transactions streamed yet. Click "Start Live Streaming" above to initialize.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default RealTimeAnalytics;
