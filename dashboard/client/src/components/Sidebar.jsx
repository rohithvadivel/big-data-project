import { NavLink } from 'react-router-dom';
import {
    FiHome, FiTrendingUp, FiUsers, FiPackage,
    FiMapPin, FiCreditCard, FiClock, FiDatabase, FiUploadCloud, FiActivity
} from 'react-icons/fi';

const navItems = [
    { path: '/', label: 'Overview', icon: <FiHome />, section: 'Dashboard' },
    { path: '/realtime', label: 'Real-Time Streams', icon: <FiActivity />, section: 'Real-Time' },
    { path: '/upload', label: 'Upload Data', icon: <FiUploadCloud />, section: 'Data' },
    { path: '/sales', label: 'Sales Analysis', icon: <FiTrendingUp />, section: 'Analytics' },
    { path: '/customers', label: 'Customer Insights', icon: <FiUsers />, section: 'Analytics' },
    { path: '/products', label: 'Product Performance', icon: <FiPackage />, section: 'Analytics' },
    { path: '/geographic', label: 'Geographic Analysis', icon: <FiMapPin />, section: 'Analytics' },
    { path: '/payments', label: 'Payment Analytics', icon: <FiCreditCard />, section: 'Analytics' },
    { path: '/timeseries', label: 'Time Series', icon: <FiClock />, section: 'Analytics' },
];

function Sidebar() {
    let currentSection = '';

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="sidebar-logo-icon">📊</div>
                    <div className="sidebar-logo-text">
                        <h1>BigData Analytics</h1>
                        <p













                            )}
                            <NavLink
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `sidebar-nav-item ${isActive ? 'active' : ''}`
                                }
                            >
                                <span className="icon">{item.icon}</span>
                                <span>{item.label}</span>
                                {item.path === '/realtime' && (
                                    <span className="sidebar-live-dot" style={{
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: '50%',
                                        backgroundColor: '#10b981',
                                        marginLeft: 'auto',
                                        boxShadow: '0 0 8px #10b981',
                                        display: 'inline-block'
                                    }}></span>
                                )}
                            </NavLink>
                        </div>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-footer-badge">
                    <div className="hadoop-badge">H</div>
                    <div className="info">
                        <h4>Hadoop MapReduce</h4>
                        <p>500K+ Records Supported</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;


