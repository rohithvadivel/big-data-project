import { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { fetchProducts } from '../services/api';
import { formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function ProductAnalysis() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProducts()
            .then(d => { setData(d); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p className="loading-text">Analyzing product performance...</p></div>;
    if (error) return <div className="error-container"><div className="error-icon">⚠️</div><h3 className="error-title">Error</h3><p className="error-message">{error}</p></div>;

    const { topProducts = {}, topBrands = {}, bySubcategory = {}, ratingsByCategory = {} } = data || {};

    // Check for empty data
    if (!topProducts || Object.keys(topProducts).length === 0) {
        return (
            <div class


























































































































                <div className="data-table-header">
                    <h3>🏆 Top 10 Products by Revenue</h3>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Product</th>
                            <th>Revenue</th>
                            <th>Units Sold</th>
                            <th>Orders</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productEntries.map(([name, stats], i) => (
                            <tr key={name}>
                                <td>
                                    <span className={`rank-badge ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : 'default'}`}>
                                        {i + 1}
                                    </span>
                                </td>
                                <td style={{ fontWeight: 600, color: '#f1f5f9', maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {name.split('|')[1] || name}
                                </td>
                                <td className="revenue-value">{formatCurrency(stats.revenue)}</td>
                                <td className="orders-value">{formatNumber(stats.unitsSold)}</td>
                                <td>{formatNumber(stats.orders)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ProductAnalysis;
