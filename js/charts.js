document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Charts
    const ctxTrend = document.getElementById('trend-chart');
    const ctxResource = document.getElementById('resource-chart');

    let trendChart, resourceChart;

    if (ctxTrend && ctxResource) {
        // --- Trend Chart (Line) ---
        trendChart = new Chart(ctxTrend, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: 'Predicted AQI',
                    data: [45, 42, 85, 120, 95, 60],
                    borderColor: '#e74c3c', // Red
                    backgroundColor: 'rgba(231, 76, 60, 0.2)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Water Stress',
                    data: [30, 30, 35, 40, 55, 50],
                    borderColor: '#3498db', // Blue
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#ccc' } }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#aaa' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#aaa' }
                    }
                }
            }
        });

        // --- Resource Chart (Bar) ---
        resourceChart = new Chart(ctxResource, {
            type: 'bar',
            data: {
                labels: ['Energy', 'Water', 'Waste Cap'],
                datasets: [{
                    label: 'Usage %',
                    data: [65, 40, 78],
                    backgroundColor: [
                        '#f1c40f', // Yellow
                        '#3498db', // Blue
                        '#e67e22'  // Orange
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#aaa' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#aaa' }
                    }
                }
            }
        });
    }

    // 2. Export Update Function (Global Scope for simplicity in this demo)
    window.updateCharts = (metrics) => {
        if (!trendChart || !resourceChart) return;

        // Simulate Trend Updates based on new AQI
        const baseAQI = metrics.aqi;
        const newTrendData = [
            baseAQI * 0.8,
            baseAQI * 0.9,
            baseAQI * 1.0,
            baseAQI * 1.2,
            baseAQI * 1.1,
            baseAQI * 0.9
        ];

        trendChart.data.datasets[0].data = newTrendData;
        trendChart.data.datasets[1].data = newTrendData.map(v => v * 0.5); // Mock water
        trendChart.update();

        // Update Resource Bar
        resourceChart.data.datasets[0].data = [
            Math.min(100, metrics.waste * 0.4), // Mock Energy
            metrics.water,                      // Real Water
            Math.min(100, metrics.waste / 3)    // Real Waste scaled
        ];
        resourceChart.update();

        console.log("Charts Updated with new metrics:", metrics);
    };
});
