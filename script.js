// Initialize variables
let misfireProb = 68;
let tappetProb = 42;
let timingProb = 85;

// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const connectionStatus = document.getElementById('connectionStatus');

mobileToggle.addEventListener('click', function () {
    connectionStatus.classList.toggle('mobile-visible');
    const icon = mobileToggle.querySelector('i');
    if (connectionStatus.classList.contains('mobile-visible')) {
        icon.className = 'fas fa-times';
        mobileToggle.innerHTML = '<i class="fas fa-times"></i> CLOSE';
    } else {
        icon.className = 'fas fa-bars';
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i> MENU';
    }
});

// Update time function
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false });
    document.getElementById('update-time').textContent = timeString;

    // Update current year in copyright
    document.getElementById('current-year').textContent = now.getFullYear();
}

// Update probability values (simulating data from Raspberry Pi)
function updateProbabilities() {
    // Simulate small random fluctuations in probabilities
    misfireProb = Math.min(100, Math.max(0, misfireProb + (Math.random() - 0.5) * 3));
    tappetProb = Math.min(100, Math.max(0, tappetProb + (Math.random() - 0.5) * 2));
    timingProb = Math.min(100, Math.max(0, timingProb + (Math.random() - 0.5) * 4));

    // Update display values
    document.getElementById('misfire-prob').textContent = Math.round(misfireProb) + '%';
    document.getElementById('tappet-prob').textContent = Math.round(tappetProb) + '%';
    document.getElementById('timing-prob').textContent = Math.round(timingProb) + '%';

    // Update progress bars
    document.getElementById('misfire-bar').style.width = Math.round(misfireProb) + '%';
    document.getElementById('tappet-bar').style.width = Math.round(tappetProb) + '%';
    document.getElementById('timing-bar').style.width = Math.round(timingProb) + '%';

    // Update live data values
    document.getElementById('rpm-value').textContent = Math.floor(2000 + Math.random() * 2000).toLocaleString();
    document.getElementById('temp-value').textContent = Math.floor(85 + Math.random() * 15) + '°C';
    document.getElementById('oil-value').textContent = Math.floor(35 + Math.random() * 15) + ' PSI';
    document.getElementById('vibration-value').textContent = (5 + Math.random() * 5).toFixed(1);

    // Update trend chart data
    updateChartData();
}

// Initialize charts
let trendChart, distributionChart;

function initializeCharts() {
    const trendCtx = document.getElementById('trendChart').getContext('2d');
    const distributionCtx = document.getElementById('distributionChart').getContext('2d');

    // Generate time labels for last 24 hours
    const timeLabels = [];
    for (let i = 23; i >= 0; i--) {
        const d = new Date();
        d.setHours(d.getHours() - i);
        timeLabels.push(d.getHours() + ':00');
    }

    // Trend Chart
    trendChart = new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: timeLabels,
            datasets: [
                {
                    label: 'Misfire',
                    data: Array(24).fill(0).map(() => Math.floor(Math.random() * 30) + 40),
                    borderColor: '#00d4ff',
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Tappet',
                    data: Array(24).fill(0).map(() => Math.floor(Math.random() * 40) + 20),
                    borderColor: '#9b59b6',
                    backgroundColor: 'rgba(155, 89, 182, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Timing',
                    data: Array(24).fill(0).map(() => Math.floor(Math.random() * 20) + 70),
                    borderColor: '#ff4757',
                    backgroundColor: 'rgba(255, 71, 87, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#a0aec0',
                        font: {
                            family: 'Roboto Mono',
                            size: window.innerWidth < 576 ? 10 : 12
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0aec0',
                        font: {
                            family: 'Roboto Mono',
                            size: window.innerWidth < 576 ? 9 : 11
                        },
                        maxRotation: window.innerWidth < 576 ? 45 : 0
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a0aec0',
                        font: {
                            family: 'Roboto Mono',
                            size: window.innerWidth < 576 ? 9 : 11
                        },
                        callback: function (value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });

    // Distribution Chart
    distributionChart = new Chart(distributionCtx, {
        type: 'doughnut',
        data: {
            labels: ['Misfire', 'Tappet', 'Timing', 'Other'],
            datasets: [{
                data: [misfireProb, tappetProb, timingProb, 100 - misfireProb - tappetProb - timingProb],
                backgroundColor: [
                    'rgba(0, 212, 255, 0.8)',
                    'rgba(155, 89, 182, 0.8)',
                    'rgba(255, 71, 87, 0.8)',
                    'rgba(255, 255, 255, 0.2)'
                ],
                borderColor: [
                    '#00d4ff',
                    '#9b59b6',
                    '#ff4757',
                    '#ffffff'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#a0aec0',
                        font: {
                            family: 'Roboto Mono',
                            size: window.innerWidth < 576 ? 10 : 12
                        }
                    }
                }
            }
        }
    });
}

// Update chart data with new values
function updateChartData() {
    if (trendChart && distributionChart) {
        // Shift data left and add new point for trend chart
        trendChart.data.datasets[0].data.shift();
        trendChart.data.datasets[0].data.push(misfireProb);

        trendChart.data.datasets[1].data.shift();
        trendChart.data.datasets[1].data.push(tappetProb);

        trendChart.data.datasets[2].data.shift();
        trendChart.data.datasets[2].data.push(timingProb);

        // Update distribution chart
        distributionChart.data.datasets[0].data = [
            misfireProb,
            tappetProb,
            timingProb,
            Math.max(0, 100 - misfireProb - tappetProb - timingProb)
        ];

        trendChart.update();
        distributionChart.update();
    }
}

// Add connection status animation
function animateConnection() {
    const indicator = document.querySelector('.status-indicator');
    let isConnected = true;

    setInterval(() => {
        if (isConnected) {
            // Simulate occasional connection drop
            if (Math.random() < 0.05) {
                indicator.style.backgroundColor = 'var(--warning-color)';
                indicator.style.boxShadow = '0 0 8px var(--warning-color)';
                document.querySelector('.pi-info').textContent = 'RECONNECTING...';
                isConnected = false;

                setTimeout(() => {
                    indicator.style.backgroundColor = 'var(--success-color)';
                    indicator.style.boxShadow = '0 0 8px var(--success-color)';
                    document.querySelector('.pi-info').textContent = 'RASPBERRY PI 4';
                    isConnected = true;
                }, 2000);
            }
        }
    }, 5000);
}

// Handle window resize for chart responsiveness
let resizeTimeout;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
        if (trendChart && distributionChart) {
            trendChart.resize();
            distributionChart.resize();
        }
    }, 250);
});

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function () {
    updateTime();
    initializeCharts();
    animateConnection();

    // Update time every second
    setInterval(updateTime, 1000);

    // Update probabilities every 3 seconds (simulating Raspberry Pi data stream)
    setInterval(updateProbabilities, 3000);

    // Add initial animation to probability bars
    setTimeout(() => {
        document.querySelectorAll('.probability-bar').forEach(bar => {
            bar.style.transition = 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
    }, 500);
});