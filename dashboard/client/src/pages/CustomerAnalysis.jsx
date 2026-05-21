import { useState, useEffect } from 'react';
import { Bar, Doughnut, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { fetchCustomers } from '../services/api';
import { formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function CustomerAnalysis() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCustomers()
            .then(d => { setData(d); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p className="loading-text">Analyzing customer behavior...</p></div>;
    if (error) return <div className="error-container"><div className="error-icon">⚠️</div><h3 className="error-title">Error</h3><p className="error-message">{error}</p></div>;

    const { byGender = {}, byAgeGroup = {}, byLoyaltyTier = {}, segmentation = {}, totalCustomers = 0, avgOrderValue = 0 } = data || {};

    // Check for empty data
    if (!byGender || Object.keys(byGender).length === 0) {
        ret










































































































































                    <div className="chart-wrapper" style={{ maxHeight: '300px' }}>
                        <Doughnut data={segChartData} options={doughnutDefaults} />
                    </div>
                </div>
            </div>

            {/* Demographics Table */}
            <div className="data-table-container animate-in">
                <div className="data-table-header">
                    <h3>📋 Customer Demographics Summary</h3>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Age Group</th>
                            <th>Total Spent</th>
                            <th>Orders</th>
                            <th>Avg Order Value</th>
                            <th>% of Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ageLabels.sort().map(age => (
                            <tr key={age}>
                                <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{age}</td>
                                <td className="revenue-value">{formatCurrency(byAgeGroup[age].totalSpent)}</td>
                                <td className="orders-value">{formatNumber(byAgeGroup[age].orders)}</td>
                                <td>{formatCurrency(byAgeGroup[age].avgOrder)}</td>
                                <td>{((byAgeGroup[age].totalSpent / totalSpent) * 100).toFixed(1)}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CustomerAnalysis;
