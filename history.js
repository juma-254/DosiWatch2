document.addEventListener('DOMContentLoaded', function() {
    // Initialize history chart
    initializeHistoryChart();
    
    // Set up filter functionality
    setupFilters();
    
    // Set up pagination
    setupPagination();
    
    // Set up export functionality
    setupExport();
});

// Initialize the history chart
function initializeHistoryChart() {
    const historyCtx = document.getElementById('historyChart').getContext('2d');
    const historyChart = new Chart(historyCtx, {
        type: 'line',
        data: {
            labels: ['Sep 5', 'Sep 6', 'Sep 7', 'Sep 8', 'Sep 9', 'Sep 10', 'Sep 11', 'Sep 12'],
            datasets: [
                {
                    label: 'Average Radiation (μSv/h)',
                    data: [0.38, 0.42, 0.35, 0.41, 0.39, 0.44, 0.37, 0.42],
                    borderColor: '#e76f51',
                    backgroundColor: 'rgba(231, 111, 81, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Max Radiation (μSv/h)',
                    data: [0.85, 0.92, 0.78, 0.88, 0.82, 0.95, 0.84, 0.87],
                    borderColor: '#f4a261',
                    backgroundColor: 'rgba(244, 162, 97, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderDash: [5, 5]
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
}

// Set up filter functionality
function setupFilters() {
    const filterBtn = document.querySelector('.filter-btn');
    const dateRangeSelect = document.getElementById('date-range');
    const radiationTypeSelect = document.getElementById('radiation-type');
    const locationSelect = document.getElementById('location');
    
    filterBtn.addEventListener('click', function() {
        // In a real application, this would filter the data
        // For this demo, we'll just show a loading message
        
        const originalTitle = document.querySelector('.page-title').textContent;
        document.querySelector('.page-title').textContent = 'Applying filters...';
        
        setTimeout(() => {
            document.querySelector('.page-title').textContent = 'Radiation History';
            alert(`Filters applied:\nDate Range: ${dateRangeSelect.value}\nRadiation Type: ${radiationTypeSelect.value}\nLocation: ${locationSelect.value}`);
        }, 1000);
    });
}

// Set up pagination
function setupPagination() {
    const prevBtn = document.querySelector('.pagination-btn:first-child');
    const nextBtn = document.querySelector('.pagination-btn:last-child');
    const pageInfo = document.querySelector('.pagination-info');
    
    let currentPage = 1;
    const totalPages = 5;
    
    nextBtn.addEventListener('click', function() {
        if (currentPage < totalPages) {
            currentPage++;
            updatePagination();
        }
    });
    
    prevBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            updatePagination();
        }
    });
    
    function updatePagination() {
        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
        
        // In a real app, this would load the appropriate page of data
        // For this demo, we'll just show a loading message
        
        const originalTitle = document.querySelector('.page-title').textContent;
        document.querySelector('.page-title').textContent = `Loading page ${currentPage}...`;
        
        setTimeout(() => {
            document.querySelector('.page-title').textContent = 'Radiation History';
        }, 500);
    }
}

// Set up export functionality
function setupExport() {
    const exportBtn = document.querySelector('.export-btn');
    
    exportBtn.addEventListener('click', function() {
        // In a real application, this would export the data
        // For this demo, we'll just show a confirmation
        
        const originalTitle = document.querySelector('.page-title').textContent;
        document.querySelector('.page-title').textContent = 'Preparing export...';
        
        setTimeout(() => {
            document.querySelector('.page-title').textContent = 'Radiation History';
            alert('Data exported successfully!');
        }, 1000);
    });
}