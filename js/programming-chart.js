Chart.defaults.font.family = 'Montserrat, sans-serif';
document.fonts.ready.then(() => Object.values(Chart.instances).forEach(chart => chart.update()));

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Programming Languages Radar Chart
  const radarCtx = document.getElementById('programmingRadarChart');
  if (radarCtx && window.skillsData && window.skillsData.programming) {
    const data = window.skillsData.programming;
    
    new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: data.map(lang => lang.name),
        datasets: [{
          label: 'Level',
          data: data.map(lang => lang.level * 10), // Convert to percentage
          borderColor: '#ffffff',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#191413',
          pointHoverBackgroundColor: '#ffffff',
          pointHoverBorderColor: '#ffffff'
        }, {
          label: 'Preference',
          data: data.map(lang => lang.preference * 10), // Convert to percentage
          borderColor: '#ee9287',
          backgroundColor: 'rgba(238, 146, 135, 0.2)',
          pointBackgroundColor: '#ee9287',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#ee9287'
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
          r: {
            angleLines: {
              color: '#3c312e'
            },
            grid: {
              color: '#3c312e'
            },
            pointLabels: {
              color: '#f3eae2',
              font: {
                size: 11
              }
            },
            ticks: {
              color: '#f3eae2',
              backdropColor: 'transparent',
              stepSize: 20,
              display: false
            },
            beginAtZero: true,
            max: 100
          }
        }
      }
    });
  }
});