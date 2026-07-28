const API_URL = 'http://localhost:5000/api';

export const reportService = {
  // Summary stats
  getSummary: async () => {
    const [patients, appointments, billing] = await Promise.all([
      fetch(`${API_URL}/patients`).then(r => r.json()),
      fetch(`${API_URL}/appointments`).then(r => r.json()),
      fetch(`${API_URL}/billing`).then(r => r.json()),
    ]);

    const totalRevenue = billing.reduce((sum, b) => sum + (b.amount || 0), 0);
    const paidInvoices = billing.filter(b => b.status === 'Paid').length;
    const pendingInvoices = billing.filter(b => b.status === 'Pending').length;

    return {
      totalPatients: patients.length,
      totalAppointments: appointments.length,
      totalRevenue,
      paidInvoices,
      pendingInvoices,
      activePatients: patients.filter(p => p.status === 'Active').length,
    };
  },

  // Department breakdown
  getDepartmentStats: async () => {
    const patients = await fetch(`${API_URL}/patients`).then(r => r.json());
    const deptMap = {};
    patients.forEach(p => {
      deptMap[p.department] = (deptMap[p.department] || 0) + 1;
    });
    return Object.entries(deptMap).map(([dept, count]) => ({ dept, count }));
  }
};
