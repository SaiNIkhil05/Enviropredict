document.addEventListener('DOMContentLoaded', () => {

    // Global Defaults
    Chart.defaults.color = '#e0e0e0';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. LSTM Chart (Line: Actual vs Predicted)
    const ctxLSTM = document.getElementById('lstmChart');
    if (ctxLSTM) {
        new Chart(ctxLSTM, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                datasets: [
                    {
                        label: 'Actual / Ground Truth',
                        data: [45, 42, 55, 65, 58, 50, 48],
                        borderColor: 'rgba(255, 255, 255, 0.5)',
                        borderWidth: 2,
                        borderDash: [5, 5], // Dashed line for actual
                        pointRadius: 0,
                        tension: 0.4
                    },
                    {
                        label: 'LSTM Prediction',
                        data: [46, 43, 58, 63, 60, 52, 49],
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        borderWidth: 3,
                        pointBackgroundColor: '#3498db',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'PM2.5: AI Forecast Model (24h Window)',
                        font: { size: 14 }
                    },
                    legend: { position: 'bottom' }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255,255,255,0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // 2. Random Forest Chart (Doughnut: Risk Classification)
    const ctxRF = document.getElementById('rfChart');
    if (ctxRF) {
        new Chart(ctxRF, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Moderate Risk', 'Critical Stress'],
                datasets: [{
                    data: [55, 30, 15], // Percentage distribution
                    backgroundColor: [
                        '#2ecc71', // Green
                        '#f39c12', // Orange
                        '#e74c3c'  // Red
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'City Ward Water Stress Classification',
                        font: { size: 14 }
                    },
                    legend: { position: 'right' }
                },
                cutout: '60%'
            }
        });
    }

    // 3. GNN Chart (Bar: Optimization Efficiency)
    const ctxGNN = document.getElementById('gnnChart');
    if (ctxGNN) {
        new Chart(ctxGNN, {
            type: 'bar',
            data: {
                labels: ['Distance (km)', 'Fuel (L)', 'Time (hrs)'],
                datasets: [
                    {
                        label: 'Traditional Routing',
                        data: [120, 45, 8.5],
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        borderColor: 'rgba(255, 255, 255, 0.5)',
                        borderWidth: 1
                    },
                    {
                        label: 'GNN Optimized',
                        data: [85, 31, 5.2], // Reduced values showing efficiency
                        backgroundColor: '#f1c40f',
                        borderColor: '#f39c12',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Logistics Efficiency Comparison',
                        font: { size: 14 }
                    },
                    legend: { position: 'bottom' }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255,255,255,0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

});
