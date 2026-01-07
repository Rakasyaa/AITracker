// Dashboard Charts
document.addEventListener('DOMContentLoaded', function() {
    
    // Time Distribution Pie Chart
    const timeDistCtx = document.getElementById('timeDistributionChart');
    if (timeDistCtx) {
        new Chart(timeDistCtx, {
            type: 'doughnut',
            data: {
                labels: ['Membaca Materi', 'AI Chat', 'Browsing Referensi', 'Idle'],
                datasets: [{
                    data: [45, 30, 15, 10],
                    backgroundColor: [
                        '#6366f1',
                        '#8b5cf6',
                        '#10b981',
                        '#f59e0b'
                    ],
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
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Application Usage Bar Chart
    const appUsageCtx = document.getElementById('appUsageChart');
    if (appUsageCtx) {
        new Chart(appUsageCtx, {
            type: 'bar',
            data: {
                labels: ['Browser', 'AI Chat', 'Word Processor', 'Calculator', 'Video Player'],
                datasets: [{
                    label: 'Durasi (menit)',
                    data: [85, 65, 45, 20, 15],
                    backgroundColor: [
                        '#6366f1',
                        '#8b5cf6',
                        '#10b981',
                        '#f59e0b',
                        '#3b82f6'
                    ],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + ' min';
                            }
                        }
                    }
                }
            }
        });
    }
});
