import { useState, useEffect } from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement,
    LineElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { fetchSales } from '../services/api';
import { formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

function SalesAnalysis() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSales()
            .then(d => { setData(d); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p className="loading-text">Analyzing sales data...</p></div>;
    if (error) return <div className="error-container"><div className="error-icon">⚠️</div><h3 className="error-title">Error</h3><p className="error-message">{error}</p></div>;

    const { byCategory = {}, byMonth = {}, byCategoryMonth = {} } = data || {};

    // Check for empty data
    if (!byCategory || Object.keys(byCategory).length === 0) {
        retur













































































































































































                    <h3>📋 Category Performance Table</h3>
                    <span className="chart-badge">{catEntries.length} Categories</span>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Category</th>
                            <th>Revenue</th>
                            <th>Orders</th>
                            <th>Avg Order Value</th>
                            <th>Revenue Share</th>
                        </tr>
                    </thead>
                    <tbody>
                        {catEntries.map(([name, stats], i) => (
                            <tr key={name}>
                                <td>
                                    <span className={`rank-badge ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : 'default'}`}>
                                        {i + 1}
                                    </span>
                                </td>
                                <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{name}</td>
                                <td className="revenue-value">{formatCurrency(stats.revenue)}</td>
                                <td className="orders-value">{formatNumber(stats.orders)}</td>
                                <td>{formatCurrency(stats.revenue / stats.orders)}</td>
                                <td>{((stats.revenue / totalRevenue) * 100).toFixed(1)}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default SalesAnalysis;
