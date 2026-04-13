/**
 * Dashboard Charts - Chart.js visualizations
 */

let charts = {
    velocity: null,
    intensity: null,
    radar: null,
    risk: null,
    divergence: null
};

/**
 * Create velocity gauge chart
 */
function createVelocityGauge() {
    const ctx = document.getElementById('velocityGauge');
    if (!ctx) return;
    
    if (charts.velocity) {
        charts.velocity.destroy();
    }
    
    charts.velocity = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Used', 'Remaining'],
            datasets: [{
                data: [100, 0],
                backgroundColor: ['#EF4444', '#F3F4F6'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            }
        }
    });
}

/**
 * Create intensity chart
 */
function createIntensityChart(timeSeriesData) {
    const ctx = document.getElementById('intensityChart');
    if (!ctx) return;
    
    if (charts.intensity) {
        charts.intensity.destroy();
    }
    
    const labels = timeSeriesData.map(d => d.date);
    const values = timeSeriesData.map(d => d.value);
    
    charts.intensity = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Issue Intensity',
                data: values,
                borderColor: '#8B5CF6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#8B5CF6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#8B5CF6',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#6B7280'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#6B7280'
                    }
                }
            }
        }
    });
}

/**
 * Create radar chart for institutional gaps
 */
function createRadarChart(gapData) {
    const ctx = document.getElementById('radarChart');
    if (!ctx) return;
    
    if (charts.radar) {
        charts.radar.destroy();
    }
    
    const labels = Object.keys(gapData).map(key => 
        key.split('_').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ')
    );
    const values = Object.values(gapData);
    
    charts.radar = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Gap Score',
                data: values,
                borderColor: '#EF4444',
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderWidth: 3,
                pointRadius: 5,
                pointBackgroundColor: '#EF4444',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleColor: '#fff',
                    bodyColor: '#fff'
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        color: '#6B7280'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    pointLabels: {
                        color: '#374151',
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    }
                }
            }
        }
    });
}

/**
 * Create risk chart
 */
function createRiskChart() {
    const ctx = document.getElementById('riskChart');
    if (!ctx) return;
    
    if (charts.risk) {
        charts.risk.destroy();
    }
    
    charts.risk = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Negative Sentiment', 'Grievances', 'Corruption'],
            datasets: [{
                data: [15, 8, 3],
                backgroundColor: [
                    '#EF4444',
                    '#F59E0B',
                    '#10B981'
                ],
                borderRadius: 8,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 20,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#6B7280'
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#374151',
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

/**
 * Create divergence chart
 */
function createDivergenceChart(divergenceData) {
    const ctx = document.getElementById('divergenceChart');
    if (!ctx) return;
    
    if (charts.divergence) {
        charts.divergence.destroy();
    }
    
    charts.divergence = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['News Sentiment', 'Social Sentiment'],
            datasets: [{
                data: [divergenceData.news, divergenceData.social],
                backgroundColor: [
                    '#10B981',
                    '#3B82F6'
                ],
                borderRadius: 8,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        color: '#6B7280',
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#374151',
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

/**
 * Update chart data dynamically
 */
function updateChartData(chartName, newData) {
    const chart = charts[chartName];
    if (!chart) return;
    
    chart.data.datasets[0].data = newData;
    chart.update('active');
}

/**
 * Destroy all charts (cleanup)
 */
function destroyAllCharts() {
    Object.values(charts).forEach(chart => {
        if (chart) chart.destroy();
    });
    charts = {};
}

// Initialize velocity gauge on load
document.addEventListener('DOMContentLoaded', () => {
    createVelocityGauge();
    createRiskChart();
});

// Handle window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        Object.values(charts).forEach(chart => {
            if (chart) chart.resize();
        });
    }, 250);
});

// Export for use in main.js
window.createIntensityChart = createIntensityChart;
window.createRadarChart = createRadarChart;
window.createDivergenceChart = createDivergenceChart;
window.updateChartData = updateChartData;
