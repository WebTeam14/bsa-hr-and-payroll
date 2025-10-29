// Toggle for Admin icon

document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('profileDropdownBtn');
  const menu = document.getElementById('profileDropdownMenu');

  // Toggle menu on button click
  btn.addEventListener('click', function (e) {
    e.stopPropagation(); // prevent event bubbling
    menu.classList.toggle('hidden');
    
    // Update aria-expanded for accessibility
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
  });

  // Close menu if clicked outside
  document.addEventListener('click', function () {
    if (!menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
});

// Pie Chart - Department
    const deptCtx = document.getElementById('deptChart').getContext('2d');
    new Chart(deptCtx, {
      type: 'doughnut',
      data: {
        labels: ['HR', 'IT', 'Finance', 'Operations', 'Sales'],
        datasets: [{
          data: [20, 40, 25, 15, 20],
          backgroundColor: ['#3b82f6','#10b981','#8b5cf6','#f59e0b','#ef4444'],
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

    // Bar Chart - Payroll
    const payrollCtx = document.getElementById('payrollChart').getContext('2d');
    new Chart(payrollCtx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Payroll (in Lakhs)',
          data: [4.2, 4.5, 4.1, 4.8, 5.0, 4.6],
          backgroundColor: '#3b82f6'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
    legend: { position: 'bottom' }
  },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });