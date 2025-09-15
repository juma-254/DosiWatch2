document.addEventListener('DOMContentLoaded', function() {
    // Initialize analytics charts
    initializeAnalyticsCharts();
    
    // Time range selector functionality
    const timeRangeButtons = document.querySelectorAll('.time-range-btn');
    
    timeRangeButtons.forEach(button => {
        button.addEventListener('click', function() {
            timeRangeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // In a real app, this would update the charts with the selected time range
            updateChartsForTimeRange(this.textContent);
        });
    });
    
    // Add analytics-specific menu handling
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.getAttribute('href') && this.getAttribute('href') !== '#') {
                // Allow normal navigation for links with actual href values
                return;
            }
            
            e.preventDefault();
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // Update page title
            document.querySelector('.page-title').textContent = 
                this.querySelector('i').parentNode.textContent.trim();
        });
    });
});

// Initialize analytics charts
function initializeAnalyticsCharts() {
    // Peak Radiation Chart
    const peakRadiationCtx = document.getElementById('peakRadiationChart').getContext('2d');
    const peakRadiationChart = new Chart(peakRadiationCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Peak Radiation (μSv/h)',
                data: [0.65, 0.72, 0.58, 0.87, 0.63, 0.41, 0.35],
                borderColor: '#e76f51',
                backgroundColor: 'rgba(231, 111, 81, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#f8f9fa'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#f8f9fa'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#f8f9fa'
                    }
                }
            }
        }
    });
    
    // Dose Comparison Chart
    const doseComparisonCtx = document.getElementById('doseComparisonChart').getContext('2d');
    const doseComparisonChart = new Chart(doseComparisonCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'Your Dose (mSv)',
                    data: [1.2, 1.8, 2.1, 1.9, 1.5, 0.4, 0.3],
                    backgroundColor: 'rgba(42, 157, 143, 0.7)',
                    borderColor: '#2a9d8f',
                    borderWidth: 1
                },
                {
                    label: 'Facility Avg (mSv)',
                    data: [1.5, 1.6, 1.9, 1.7, 1.3, 0.5, 0.4],
                    backgroundColor: 'rgba(244, 162, 97, 0.7)',
                    borderColor: '#f4a261',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#f8f9fa'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#f8f9fa'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#f8f9fa'
                    }
                }
            }
        }
    });
    
    // Location Chart
    const locationCtx = document.getElementById('locationChart').getContext('2d');
    const locationChart = new Chart(locationCtx, {
        type: 'doughnut',
        data: {
            labels: ['Lab A', 'Lab B', 'Storage Room', 'Lab C', 'Outdoors'],
            datasets: [{
                data: [35, 20, 25, 15, 5],
                backgroundColor: [
                    '#2a9d8f',
                    '#e9c46a',
                    '#e76f51',
                    '#f4a261',
                    '#264653'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#f8f9fa'
                    }
                }
            }
        }
    });
    
    // Exposure Trend Chart
    const exposureTrendCtx = document.getElementById('exposureTrendChart').getContext('2d');
    const exposureTrendChart = new Chart(exposureTrendCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Your Exposure (mSv)',
                data: [8.5, 7.8, 9.2, 8.1],
                borderColor: '#2a9d8f',
                backgroundColor: 'rgba(42, 157, 143, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Recommended Limit (mSv)',
                data: [10, 10, 10, 10],
                borderColor: '#e76f51',
                borderDash: [5, 5],
                backgroundColor: 'transparent',
                tension: 0.4,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#f8f9fa'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#f8f9fa'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#f8f9fa'
                    }
                }
            }
        }
    });
}

// Update charts based on selected time range
function updateChartsForTimeRange(timeRange) {
    // In a real application, this would fetch new data based on the time range
    // For this example, we'll just log the selection
    console.log(`Updating charts for time range: ${timeRange}`);
    
    // Simulate loading new data
    const loadingIndicator = document.createElement('div');
    loadingIndicator.className = 'loading-indicator';
    loadingIndicator.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading data...';
    loadingIndicator.style.position = 'fixed';
    loadingIndicator.style.top = '50%';
    loadingIndicator.style.left = '50%';
    loadingIndicator.style.transform = 'translate(-50%, -50%)';
    loadingIndicator.style.background = 'var(--secondary)';
    loadingIndicator.style.padding = '20px';
    loadingIndicator.style.borderRadius = '10px';
    loadingIndicator.style.zIndex = '1000';
    loadingIndicator.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
    
    document.body.appendChild(loadingIndicator);
    
    setTimeout(() => {
        document.body.removeChild(loadingIndicator);
    }, 1000);
}