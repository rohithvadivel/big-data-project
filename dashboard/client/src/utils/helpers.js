export function formatCurrency(value) {
    if (value === undefined || value === null || isNaN(value)) return '₹0';
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
    return `₹${value.toFixed(0)}`;
}

export function formatNumber(value) {
    if (value === undefined || value === null || isNaN(value)) return '0';
    if (value >= 10000000) return `${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(1)} L`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toLocaleString();
}

export function getChartColors(count = 12) {
    const palette = [
        '#6366f1', '#06b6d4', '#10b981', '#f59e0b',
        '#ef4444', '#a855f7', '#ec4899', '#f97316',
        '#14b8a6', '#8b5cf6', '#3b82f6', '#84cc16',
        '#e11d48', '#0ea5e9', '#d946ef', '#22d3ee',
    ];
    return palette.slice(0, count);
}

export function getChartColorsAlpha(count = 12, alpha = 0.15) {
    return getChartColors(count).map(c => {
        const r = parseInt(c.slice(1, 3), 16);
        const g = parseInt(c.slice(3, 5), 16);
        const b = parseInt(c.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    });
}

// Chart.js global defaults for dark theme
export const chartDefaults = 















            bodyColor: '#94a3b8',
            borderColor: 'rgba(99, 102, 241, 0.2)',
            borderWidth: 1,
            cornerRadius: 10,
            padding: 14,
            titleFont: { family: 'Inter', size: 13, weight: 600 },
            bodyFont: { family: 'Inter', size: 12 },
            displayColors: true,
            boxPadding: 6,
        },
    },
    scales: {
        x: {
            ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            border: { color: 'rgba(255, 255, 255, 0.06)' },
        },
        y: {
            ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } },
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            border: { color: 'rgba(255, 255, 255, 0.06)' },
        },
    },
};

export const doughnutDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'right',
            labels: {
                color: '#94a3b8',
                font: { family: 'Inter', size: 12, weight: 500 },
                padding: 12,
                usePointStyle: true,
                pointStyleWidth: 10,
            },
        },
        tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#f1f5f9',
            bodyColor: '#94a3b8',
            borderColor: 'rgba(99, 102, 241, 0.2)',
            borderWidth: 1,
            cornerRadius: 10,
            padding: 14,
            titleFont: { family: 'Inter', size: 13, weight: 600 },
            bodyFont: { family: 'Inter', size: 12 },
        },
    },
    cutout: '65%',
};
