import { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { fetchGeographic } from '../services/api';
import { formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function GeographicAnalysis() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchGeographic()
            .then(d => { setData(d); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p className="loading-text">Analyzing geographic data...</p></div>;
    if (error) return <div className="error-container"><div className="error-icon">⚠️</div><h3 className="error-title">Error</h3><p className="error-message">{error}</p></div>;

    const { byRegion = {}, byState = {}, byCity = {} } = data || {};

    // Check for empty data
    if (!byRegion || Object.keys(byRegion).length === 0) {
        return (
            <div className="no-data-container" style={{ p


















































































































































































                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>City</th>
                                <th>State</th>
                                <th>Revenue</th>
                                <th>Orders</th>
                                <th>Avg Order Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cityEntries.map(([key, stats], i) => {
                                const parts = key.split('|');
                                const city = parts[0] || key;
                                const state = parts[1] || '-';
                                return (
                                    <tr key={key}>
                                        <td><span className={`rank-badge ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : 'default'}`}>{i + 1}</span></td>
                                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{city}</td>
                                        <td>{state}</td>
                                        <td className="revenue-value">{formatCurrency(stats?.revenue || 0)}</td>
                                        <td className="orders-value">{formatNumber(stats?.orders || 0)}</td>
                                        <td>{formatCurrency(stats?.avgOrder || 0)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default GeographicAnalysis;
