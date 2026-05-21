import { useState, useEffect } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement,
    LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { fetchTimeseries } from '../services/api';
import { formatCurrency, formatNumber, chartDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function TimeSeriesAnalysis() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTimeseries()
            .then(d => { setData(d); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p className="loading-text">Analyzing time patterns...</p></div>;
    if (error) return <div className="error-container"><div className="error-icon">⚠️</div><h3 className="error-title">Error</h3><p className="error-message">{error}</p></div>;

    const { hourly = {}, quarterly = {}, dailySampleSize = 0 } = data || {};

    // Check for empty data
    if (!hourly || Object.keys(hourly).length === 0) {
        return (
            <div className="no-data-container" style={{ padding: '2r


































































































































































































                    <h3>📋 Hourly Performance Breakdown</h3>
                    <span className="chart-badge">24 Hours</span>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Hour</th>
                            <th>Revenue</th>
                            <th>Orders</th>
                            <th>Avg Order Value</th>
                            <th>Period</th>
                            <th>Revenue Share</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hourEntries.map(([hour, stats]) => {
                            const h = parseInt(hour);
                            const period = h >= 17 && h <= 21 ? '🔥 Peak' : h >= 9 && h <= 16 ? '📊 Business' : '🌙 Off';
                            return (
                                <tr key={hour}>
                                    <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{hour.padStart(2, '0')}:00</td>
                                    <td className="revenue-value">{formatCurrency(stats.revenue)}</td>
                                    <td className="orders-value">{formatNumber(stats.orders)}</td>
                                    <td>{formatCurrency(stats.avgOrder)}</td>
                                    <td>{period}</td>
                                    <td>{((stats.revenue / totalRevenue) * 100).toFixed(1)}%</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TimeSeriesAnalysis;
