const API_URL = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');
const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

export const appointmentService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/appointments`, { headers: authHeaders() });
    return res.json();
  },
  create: async (data) => {
    const res = await fetch(`${API_URL}/appointments`, {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id, data) => {
    const res = await fetch(`${API_URL}/appointments/${id}`, {
      method: 'PUT', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/appointments/${id}`, { method: 'DELETE', headers: authHeaders() });
    return res.json();
  }
};
