import { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { fetchPayments } from '../services/api';
import { formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function PaymentAnalysis() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPayments()
            .then(d => { setData(d); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p className="loading-text">Analyzing payment data...</p></div>;
    if (error) return <div className="error-container"><div className="error-icon">⚠️</div><h3 className="error-title">Error</h3><p className="error-message">{error}</p></div>;

    const { byMethod = {}, byDevicePayment = {}, orderStatus = {} } = data || {};

    // Check for empty data
    if (!byMethod || Object.keys(byMethod).length === 0) {
        return (
            <div className="no-data-container" style={{ p





































































































































































                </div>
            </div>

            <div className="data-table-container animate-in">
                <div className="data-table-header">
                    <h3>📋 Payment Method Performance</h3>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Method</th>
                            <th>Revenue</th>
                            <th>Orders</th>
                            <th>Avg Order Value</th>
                            <th>Order Share</th>
                            <th>Revenue Share</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payEntries.map(([name, stats]) => (
                            <tr key={name}>
                                <td style={{ fontWeight: 600, color: '#f1f5f9' }}>
                                    <span style={{ color: payColors[name] || '#f1f5f9' }}>●</span> {name}
                                </td>
                                <td className="revenue-value">{formatCurrency(stats.revenue)}</td>
                                <td className="orders-value">{formatNumber(stats.orders)}</td>
                                <td>{formatCurrency(stats.avgOrder)}</td>
                                <td>{((stats.orders / totalOrders) * 100).toFixed(1)}%</td>
                                <td>{((stats.revenue / totalRevenue) * 100).toFixed(1)}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default PaymentAnalysis;
