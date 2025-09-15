document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar on mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });
    
    // Initialize data and charts
    initializeData();
    initializeCharts();
    setupEventListeners();
    
    // Add click events to menu items
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    function initializeData() {
        // Sample radiation data
        const radiationData = [
            { id: 1, timestamp: '2023-10-15 10:45:22', location: 'Lab A', type: 'Gamma', value: 0.42, dose: 1.24, status: 'safe' },
            { id: 2, timestamp: '2023-10-15 10:30:18', location: 'Lab B', type: 'Beta', value: 0.18, dose: 0.87, status: 'safe' },
            { id: 3, timestamp: '2023-10-15 10:15:35', location: 'Storage Room', type: 'Gamma', value: 0.87, dose: 2.15, status: 'elevated' },
            { id: 4, timestamp: '2023-10-15 10:00:42', location: 'Lab A', type: 'Gamma', value: 0.38, dose: 1.18, status: 'safe' },
            { id: 5, timestamp: '2023-10-15 09:45:29', location: 'Lab C', type: 'Beta', value: 0.22, dose: 0.92, status: 'safe' },
            { id: 6, timestamp: '2023-10-14 16:30:15', location: 'Lab B', type: 'Gamma', value: 0.55, dose: 1.87, status: 'elevated' },
            { id: 7, timestamp: '2023-10-14 15:20:38', location: 'Storage Room', type: 'Neutron', value: 0.12, dose: 0.45, status: 'safe' },
            { id: 8, timestamp: '2023-10-14 14:10:24', location: 'Lab A', type: 'Gamma', value: 0.34, dose: 1.12, status: 'safe' },
            { id: 9, timestamp: '2023-10-14 13:05:17', location: 'Lab C', type: 'Beta', value: 0.19, dose: 0.78, status: 'safe' },
            { id: 10, timestamp: '2023-10-14 11:55:43', location: 'Lab B', type: 'Gamma', value: 0.48, dose: 1.56, status: 'safe' }
        ];
        
        // Store data for filtering and sorting
        window.radiationData = radiationData;
        window.currentPage = 1;
        window.itemsPerPage = 5;
        window.totalPages = Math.ceil(radiationData.length / window.itemsPerPage);
        
        // Update pagination info
        document.getElementById('total-pages').textContent = window.totalPages;
        
        // Render initial table
        renderTableData();
    }
    
    function renderTableData() {
        const tableBody = document.getElementById('radiation-data-body');
        tableBody.innerHTML = '';
        
        const startIndex = (window.currentPage - 1) * window.itemsPerPage;
        const endIndex = Math.min(startIndex + window.itemsPerPage, window.radiationData.length);
        
        for (let i = startIndex; i < endIndex; i++) {
            const reading = window.radiationData[i];
            const row = document.createElement('tr');
            
            // Format the timestamp to be more readable
            const date = new Date(reading.timestamp);
            const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            
            // Determine status class and text
            let statusClass, statusText;
            if (reading.status === 'safe') {
                statusClass = 'status-safe';
                statusText = 'Safe';
            } else if (reading.status === 'elevated') {
                statusClass = 'status-warning';
                statusText = 'Elevated';
            } else {
                statusClass = 'status-danger';
                statusText = 'Danger';
            }
            
            row.innerHTML = `
                <td>${formattedDate}</td>
                <td>${reading.location}</td>
                <td>${reading.type}</td>
                <td>${reading.value} μSv/h</td>
                <td>${reading.dose} mSv</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view-btn" data-id="${reading.id}">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="action-btn export-btn-sm" data-id="${reading.id}">
                            <i class="fas fa-download"></i>
                        </button>
                    </div>
                </td>
            `;
            
            tableBody.appendChild(row);
        }
        
        // Update pagination buttons
        document.getElementById('prev-page').disabled = window.currentPage === 1;
        document.getElementById('next-page').disabled = window.currentPage === window.totalPages;
        document.getElementById('current-page').textContent = window.currentPage;
        
        // Add event listeners to action buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                viewReadingDetails(id);
            });
        });
        
        document.querySelectorAll('.export-btn-sm').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                exportReading(id);
            });
        });
    }
    
    function viewReadingDetails(id) {
        const reading = window.radiationData.find(item => item.id == id);
        if (reading) {
            alert(`Reading Details:\n
Timestamp: ${reading.timestamp}
Location: ${reading.location}
Type: ${reading.type}
Value: ${reading.value} μSv/h
Dose: ${reading.dose} mSv
Status: ${reading.status.charAt(0).toUpperCase() + reading.status.slice(1)}`);
        }
    }
    
    function exportReading(id) {
        const reading = window.radiationData.find(item => item.id == id);
        if (reading) {
            // In a real application, this would generate a file for download
            alert(`Exporting reading #${id}...`);
            console.log('Exporting reading:', reading);
        }
    }
    
    function initializeCharts() {
        // Radiation Type Distribution Chart
        const typeDistributionCtx = document.getElementById('typeDistributionChart').getContext('2d');
        const typeDistributionChart = new Chart(typeDistributionCtx, {
            type: 'doughnut',
            data: {
                labels: ['Gamma', 'Beta', 'Neutron', 'Alpha'],
                datasets: [{
                    data: [65, 25, 7, 3],
                    backgroundColor: [
                        '#e76f51',
                        '#f4a261',
                        '#2a9d8f',
                        '#e9c46a'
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
                            color: '#f8f9fa',
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
        
        // Location-wise Radiation Levels Chart
        const locationCtx = document.getElementById('locationChart').getContext('2d');
        const locationChart = new Chart(locationCtx, {
            type: 'bar',
            data: {
                labels: ['Lab A', 'Lab B', 'Lab C', 'Storage Room'],
                datasets: [{
                    label: 'Average Radiation (μSv/h)',
                    data: [0.38, 0.42, 0.25, 0.52],
                    backgroundColor: 'rgba(42, 157, 143, 0.7)',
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
    
    function setupEventListeners() {
        // Pagination buttons
        document.getElementById('prev-page').addEventListener('click', function() {
            if (window.currentPage > 1) {
                window.currentPage--;
                renderTableData();
            }
        });
        
        document.getElementById('next-page').addEventListener('click', function() {
            if (window.currentPage < window.totalPages) {
                window.currentPage++;
                renderTableData();
            }
        });
        
        // Apply filters button
        document.querySelector('.apply-filters-btn').addEventListener('click', function() {
            applyFilters();
        });
        
        // Export button
        document.querySelector('.export-btn').addEventListener('click', function() {
            exportAllData();
        });
        
        // Table sorting
        document.querySelectorAll('.detailed-table th').forEach((th, index) => {
            th.addEventListener('click', function() {
                sortTable(index);
            });
        });
    }
    
    function applyFilters() {
        // Get filter values
        const dateRange = document.getElementById('date-range').value;
        const radiationType = document.getElementById('radiation-type').value;
        const location = document.getElementById('location').value;
        const status = document.getElementById('status').value;
        
        // In a real application, this would filter the actual data
        // For this example, we'll just show an alert
        alert(`Filters applied:\nDate Range: ${dateRange}\nRadiation Type: ${radiationType}\nLocation: ${location}\nStatus: ${status}`);
        
        // Reset to first page after filtering
        window.currentPage = 1;
        renderTableData();
    }
    
    function exportAllData() {
        // In a real application, this would generate a CSV or Excel file
        alert('Exporting all filtered data...');
        console.log('Exporting data:', window.radiationData);
    }
    
    function sortTable(columnIndex) {
        // Determine sort direction (toggle between ascending and descending)
        const th = document.querySelectorAll('.detailed-table th')[columnIndex];
        const isCurrentlySortedAsc = th.classList.contains('sort-asc');
        const isCurrentlySortedDesc = th.classList.contains('sort-desc');
        
        // Remove sort classes from all headers
        document.querySelectorAll('.detailed-table th').forEach(header => {
            header.classList.remove('sort-asc', 'sort-desc');
        });
        
        // Determine new sort direction
        let sortDirection = 'asc';
        if (isCurrentlySortedAsc) {
            sortDirection = 'desc';
            th.classList.add('sort-desc');
        } else {
            sortDirection = 'asc';
            th.classList.add('sort-asc');
        }
        
        // Sort the data based on the selected column
        window.radiationData.sort((a, b) => {
            let valueA, valueB;
            
            switch(columnIndex) {
                case 0: // Timestamp
                    valueA = new Date(a.timestamp);
                    valueB = new Date(b.timestamp);
                    break;
                case 1: // Location
                    valueA = a.location;
                    valueB = b.location;
                    break;
                case 2: // Radiation Type
                    valueA = a.type;
                    valueB = b.type;
                    break;
                case 3: // Value
                    valueA = a.value;
                    valueB = b.value;
                    break;
                case 4: // Dose
                    valueA = a.dose;
                    valueB = b.dose;
                    break;
                case 5: // Status
                    valueA = a.status;
                    valueB = b.status;
                    break;
                default:
                    return 0;
            }
            
            if (valueA < valueB) {
                return sortDirection === 'asc' ? -1 : 1;
            }
            if (valueA > valueB) {
                return sortDirection === 'asc' ? 1 : -1;
            }
            return 0;
        });
        
        // Reset to first page and render the sorted data
        window.currentPage = 1;
        renderTableData();
    }
});