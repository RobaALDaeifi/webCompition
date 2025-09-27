// Chart.js configurations for different pages
document.addEventListener('DOMContentLoaded', function() {
    // Home page chart
    if (document.getElementById('homeChart')) {
        const homeCtx = document.getElementById('homeChart').getContext('2d');
        new Chart(homeCtx, {
            type: 'bar',
            data: {
                labels: ['Rainfed Agriculture', 'Irrigated Agriculture', 'Greenhouses'],
                datasets: [{
                    label: 'Percentage of Land Used',
                    data: [45, 40, 15],
                    backgroundColor: [
                        'rgba(0, 153, 117, 0.7)',
                        'rgba(88, 179, 104, 0.7)',
                        'rgba(217, 216, 114, 0.7)'
                    ],
                    borderColor: [
                        'rgb(0, 153, 117)',
                        'rgb(88, 179, 104)',
                        'rgb(217, 216, 114)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Percentage (%)'
                        }
                    }
                }
            }
        });
    }
    
    // Agriculture page chart
    if (document.getElementById('agricultureChart')) {
        const agricultureCtx = document.getElementById('agricultureChart').getContext('2d');
        new Chart(agricultureCtx, {
            type: 'pie',
            data: {
                labels: ['Rainfed Agriculture', 'Irrigated Agriculture', 'Greenhouses'],
                datasets: [{
                    data: [45, 40, 15],
                    backgroundColor: [
                        'rgba(0, 153, 117, 0.7)',
                        'rgba(88, 179, 104, 0.7)',
                        'rgba(217, 216, 114, 0.7)'
                    ],
                    borderColor: [
                        'rgb(0, 153, 117)',
                        'rgb(88, 179, 104)',
                        'rgb(217, 216, 114)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Irrigation page chart
    if (document.getElementById('irrigationChart')) {
        const irrigationCtx = document.getElementById('irrigationChart').getContext('2d');
        new Chart(irrigationCtx, {
            type: 'doughnut',
            data: {
                labels: ['Surface Irrigation', 'Drip Irrigation', 'Sprinkler Irrigation'],
                datasets: [{
                    data: [30, 50, 20],
                    backgroundColor: [
                        'rgba(0, 153, 117, 0.7)',
                        'rgba(88, 179, 104, 0.7)',
                        'rgba(217, 216, 114, 0.7)'
                    ],
                    borderColor: [
                        'rgb(0, 153, 117)',
                        'rgb(88, 179, 104)',
                        'rgb(217, 216, 114)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Crops page chart
    if (document.getElementById('cropsChart')) {
        const cropsCtx = document.getElementById('cropsChart').getContext('2d');
        new Chart(cropsCtx, {
            type: 'bar',
            data: {
                labels: ['Wheat', 'Barley', 'Tomatoes', 'Olives', 'Citrus'],
                datasets: [{
                    label: 'Production Volume (tons)',
                    data: [65000, 45000, 320000, 180000, 95000],
                    backgroundColor: 'rgba(0, 153, 117, 0.7)',
                    borderColor: 'rgb(0, 153, 117)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Tons'
                        }
                    }
                }
            }
        });
    }
    
    // Vertical farming page chart
    if (document.getElementById('verticalFarmingChart')) {
        const verticalCtx = document.getElementById('verticalFarmingChart').getContext('2d');
        new Chart(verticalCtx, {
            type: 'line',
            data: {
                labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
                datasets: [{
                    label: 'Vertical Farming Adoption (%)',
                    data: [5, 12, 25, 40, 60, 75],
                    backgroundColor: 'rgba(0, 153, 117, 0.2)',
                    borderColor: 'rgb(0, 153, 117)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Adoption Rate (%)'
                        }
                    }
                }
            }
        });
    }
    
    // Diseases page chart
    if (document.getElementById('diseasesChart')) {
        const diseasesCtx = document.getElementById('diseasesChart').getContext('2d');
        new Chart(diseasesCtx, {
            type: 'bar',
            data: {
                labels: ['Potatoes', 'Tomatoes', 'Grapes', 'Cucumbers', 'Vegetables'],
                datasets: [{
                    label: 'Affected Crops (%)',
                    data: [35, 45, 25, 30, 40],
                    backgroundColor: 'rgba(217, 216, 114, 0.7)',
                    borderColor: 'rgb(217, 216, 114)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Affected (%)'
                        }
                    }
                }
            }
        });
    }
});