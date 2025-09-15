document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar on mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close alert banner
    const alertClose = document.querySelector('.alert-close');
    const alertBanner = document.querySelector('.alert-banner');
    
    if (alertClose && alertBanner) {
        alertClose.addEventListener('click', function() {
            alertBanner.style.display = 'none';
        });
    }
    
    // Initialize charts if they exist on the page
    if (document.getElementById('radiationChart')) {
        initializeCharts();
    }
    
    // Simulate live data updates if on dashboard
    if (document.querySelector('.stat-cards')) {
        simulateLiveData();
    }
    
    // Add click events to menu items for navigation
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all menu items
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // In a real app, this would load the appropriate content
            // For this example, we'll just update the page title
            const pageTitle = document.querySelector('.page-title');
            if (pageTitle) {
                pageTitle.textContent = this.textContent.trim();
            }
        });
    });
    
    // Initialize charts
    function initializeCharts() {
        // Radiation Level Chart
        const radiationCtx = document.getElementById('radiationChart').getContext('2d');
        const radiationChart = new Chart(radiationCtx, {
            type: 'line',
            data: {
                labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
                datasets: [{
                    label: 'Radiation Level (μSv/h)',
                    data: [0.35, 0.28, 0.31, 0.42, 0.38, 0.45, 0.39, 0.42],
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
        
        // Dose Accumulation Chart
        const doseCtx = document.getElementById('doseChart').getContext('2d');
        const doseChart = new Chart(doseCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Dose Accumulation (mSv)',
                    data: [2.1, 1.8, 2.4, 1.9, 1.2, 0.4, 0.3],
                    backgroundColor: 'rgba(42, 157, 143, 0.5)',
                    borderColor: '#2a9d8f',
                    borderWidth: 1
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
    
    // Simulate live data updates
    function simulateLiveData() {
        const statCards = document.querySelectorAll('.stat-card');
        const statValues = document.querySelectorAll('.stat-value');
        
        setInterval(() => {
            // Update radiation value
            const radiationValue = parseFloat(statValues[0].textContent);
            const newRadiationValue = (radiationValue + (Math.random() * 0.1 - 0.05)).toFixed(2);
            statValues[0].textContent = newRadiationValue + ' μSv/h';
            
            // Update dose value
            const doseValue = parseFloat(statValues[1].textContent);
            const newDoseValue = (doseValue + Math.random() * 0.01).toFixed(2);
            statValues[1].textContent = newDoseValue + ' mSv';
            
            // Update battery value (decrease slowly)
            const batteryValue = parseFloat(statValues[2].textContent);
            if (batteryValue > 10) {
                const newBatteryValue = (batteryValue - 0.01).toFixed(0);
                statValues[2].textContent = newBatteryValue + '%';
            }
            
            // Update time value
            const timeValue = statValues[3].textContent.split(' ');
            const hours = parseInt(timeValue[0].replace('h', ''));
            const minutes = parseInt(timeValue[1].replace('m', ''));
            
            let newMinutes = minutes + 1;
            let newHours = hours;
            
            if (newMinutes >= 60) {
                newHours++;
                newMinutes = 0;
            }
            
            statValues[3].textContent = newHours + 'h ' + newMinutes + 'm';
        }, 5000);
    }
    
    // Add notification functionality
    const notificationBtn = document.querySelector('.notification-btn');
    const notificationBadge = document.querySelector('.notification-badge');
    
    if (notificationBtn && notificationBadge) {
        notificationBtn.addEventListener('click', function() {
            // In a real app, this would show a notifications panel
            notificationBadge.textContent = '0';
            notificationBadge.style.display = 'none';
            
            // Show a temporary message
            const originalTitle = document.querySelector('.page-title').textContent;
            document.querySelector('.page-title').textContent = 'No new notifications';
            
            setTimeout(() => {
                document.querySelector('.page-title').textContent = originalTitle;
            }, 2000);
        });
    }
});