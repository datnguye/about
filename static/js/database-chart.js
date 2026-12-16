document.addEventListener('DOMContentLoaded', () => {
  // Initialize Database Bar Chart
  const barCtx = document.getElementById('databaseBarChart');
  if (barCtx && window.skillsData && window.skillsData.databases) {
    const data = window.skillsData.databases;
    
    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: data.map(db => db.name),
        datasets: [{
          label: 'Proficiency',
          data: data.map(db => db.percentage),
          backgroundColor: [
            'rgba(221, 119, 108, 0.8)',
            'rgba(221, 119, 108, 0.7)',
            'rgba(221, 119, 108, 0.6)',
            'rgba(221, 119, 108, 0.5)',
            'rgba(221, 119, 108, 0.4)'
          ],
          borderColor: '#dd776c',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.parsed.x + '%';
              }
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: '#3c312e'
            },
            ticks: {
              color: '#f3eae2',
              callback: function(value) {
                return value + '%';
              }
            }
          },
          y: {
            grid: {
              display: false
            },
            ticks: {
              color: '#f3eae2',
              font: {
                size: 11
              }
            }
          }
        }
      }
    });
  }
});