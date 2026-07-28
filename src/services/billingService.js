const API_URL = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');
const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

export const billingService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/billing`, { headers: authHeaders() });
    return res.json();
  },
  create: async (data) => {
    const res = await fetch(`${API_URL}/billing`, {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id, data) => {
    const res = await fetch(`${API_URL}/billing/${id}`, {
      method: 'PUT', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/billing/${id}`, { method: 'DELETE', headers: authHeaders() });
    return res.json();
  }
};
