import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import SalesAnalysis from './pages/SalesAnalysis';
import CustomerAnalysis from './pages/CustomerAnalysis';
import ProductAnalysis from './pages/ProductAnalysis';
import GeographicAnalysis from './pages/GeographicAnalysis';
import PaymentAnalysis from './pages/PaymentAnalysis';
import TimeSeriesAnalysis from './pages/TimeSeriesAnalysis';
import DataUpload from './pages/DataUpload';
import RealTimeAnalytics from './pages/RealTimeAnalytics';

function App() {
    return (
        <Router>
            <div className="app-container">
                <Sidebar />
                <main className="main-content">
                    <ErrorBoundary>
                        <Routes>
                            <Route path="/" element={<Overview />} />
                            <Route path="/sales" element={<SalesAnalysis />} />
                            <Route path="/customers" element={<CustomerAnalysis />} />
                            <Route path="/products" element={<ProductAnalysis />} />
                            <Route path="/geographic" element={<GeographicAnalysis />} />
                            <Route path="/payments" element={<PaymentAnalysis />} />
                            <Route path="/timeseries" element={<TimeSeriesAnalysis />} />
                            <Route path="/upload" element={<DataUpload />} />
                            <Route path="/realtime" element={<RealTimeAnalytics />} />
                        </Routes>
                    </ErrorBoundary>
                </main>
            </div>
        </Router>
    );
}

export default App;

