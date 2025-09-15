document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar on mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });
    
    // Initialize charts
    initializeCharts();
    
    // Alert item interactions
    setupAlertInteractions();
    
    // Filter functionality
    setupFilters();
    
    // Initialize charts
    function initializeCharts() {
        // Alert Statistics Chart
        const alertStatsCtx = document.getElementById('alertStatsChart').getContext('2d');
        const alertStatsChart = new Chart(alertStatsCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Total Alerts',
                    data: [12, 19, 8, 15, 24, 5, 10],
                    borderColor: '#e76f51',
                    backgroundColor: 'rgba(231, 111, 81, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Resolved Alerts',
                    data: [8, 15, 5, 10, 18, 3, 7],
                    borderColor: '#2a9d8f',
                    backgroundColor: 'rgba(42, 157, 143, 0.1)',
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
        
        // Alert Types Distribution Chart
        const alertTypesCtx = document.getElementById('alertTypesChart').getContext('2d');
        const alertTypesChart = new Chart(alertTypesCtx, {
            type: 'doughnut',
            data: {
                labels: ['Danger', 'Warning', 'Info'],
                datasets: [{
                    data: [15, 28, 12],
                    backgroundColor: [
                        '#e76f51',
                        '#f4a261',
                        '#2a9d8f'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#f8f9fa',
                            padding: 15
                        }
                    }
                }
            }
        });
    }
    
    // Setup alert interactions
    function setupAlertInteractions() {
        const alertItems = document.querySelectorAll('.alert-item');
        const markReadButtons = document.querySelectorAll('.mark-read');
        const resolveButtons = document.querySelectorAll('.resolve, .unresolve');
        
        // Toggle read status
        markReadButtons.forEach(button => {
            button.addEventListener('click', function() {
                const alertItem = this.closest('.alert-item');
                alertItem.classList.toggle('unread');
                
                // Update button icon
                const icon = this.querySelector('i');
                if (alertItem.classList.contains('unread')) {
                    icon.className = 'fas fa-envelope-open';
                    this.title = 'Mark as read';
                } else {
                    icon.className = 'fas fa-envelope';
                    this.title = 'Mark as unread';
                }
            });
        });
        
        // Toggle resolved status
        resolveButtons.forEach(button => {
            button.addEventListener('click', function() {
                const alertItem = this.closest('.alert-item');
                const isResolveButton = this.classList.contains('resolve');
                
                if (isResolveButton) {
                    alertItem.classList.add('resolved');
                    this.classList.remove('resolve');
                    this.classList.add('unresolve');
                    
                    const icon = this.querySelector('i');
                    icon.className = 'fas fa-redo';
                    this.title = 'Reopen alert';
                } else {
                    alertItem.classList.remove('resolved');
                    this.classList.remove('unresolve');
                    this.classList.add('resolve');
                    
                    const icon = this.querySelector('i');
                    icon.className = 'fas fa-check';
                    this.title = 'Resolve alert';
                }
            });
        });
    }
    
    // Setup filter functionality
    function setupFilters() {
        const filterBtn = document.querySelector('.filter-btn');
        const alertItems = document.querySelectorAll('.alert-item');
        
        filterBtn.addEventListener('click', function() {
            const alertType = document.getElementById('alert-type').value;
            const status = document.getElementById('status').value;
            
            alertItems.forEach(item => {
                let showItem = true;
                
                // Filter by alert type
                if (alertType !== 'all') {
                    const iconType = item.querySelector('.alert-icon').classList.contains(alertType);
                    if (!iconType) showItem = false;
                }
                
                // Filter by status
                if (status !== 'all') {
                    if (status === 'unread' && !item.classList.contains('unread')) showItem = false;
                    if (status === 'read' && item.classList.contains('unread')) showItem = false;
                    if (status === 'resolved' && !item.classList.contains('resolved')) showItem = false;
                }
                
                // Show or hide based on filters
                if (showItem) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // Add notification functionality
    const notificationBtn = document.querySelector('.notification-btn');
    const notificationBadge = document.querySelector('.notification-badge');
    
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
});