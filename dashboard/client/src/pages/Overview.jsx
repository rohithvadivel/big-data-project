import { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS, CategoryScale, LinearScale, BarElement,
    ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { FiTrendingUp, FiShoppingCart, FiUsers, FiDollarSign, FiPackage, FiGlobe } from 'react-icons/fi';
import { fetchOverview, fetchSales, fetchPayments } from '../services/api';
import { formatCurrency, formatNumber, getChartColors, getChartColorsAlpha, chartDefaults, doughnutDefaults } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

function Overview() {
    const [overview, setOverview] = useState(null);
    const [sales, setSales] = useState(null);
    const [payments, setPayments] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        Promise.all([fetchOverview(), fetchSales(), fetchPayments()])
            .then(([ov, sl, py]) => {
                setOverview(ov);
                setSales(sl);
                setPayments(py);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <div className="loading-container">
            <div className="loadin






























































































































































































                                }} />
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Charts Row 2 */}
            {(payLabels.length > 0 || statLabels.length > 0) && (
                <div className="charts-grid">
                    {payLabels.length > 0 && (
                        <div className="chart-card animate-in">
                            <div className="chart-card-header">
                                <h3>💳 Payment Method Distribution</h3>
                                <span className="chart-badge">{payLabels.length} Methods</span>
                            </div>
                            <div className="chart-wrapper" style={{ maxHeight: '320px' }}>
                                <Doughnut data={paymentChartData} options={doughnutDefaults} />
                            </div>
                        </div>
                    )}

                    {statLabels.length > 0 && (
                        <div className="chart-card animate-in">
                            <div className="chart-card-header">
                                <h3>📦 Order Status Distribution</h3>
                                <span className="chart-badge">All Orders</span>
                            </div>
                            <div className="chart-wrapper" style={{ maxHeight: '320px' }}>
                                <Doughnut data={statusChartData} options={doughnutDefaults} />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Overview;
