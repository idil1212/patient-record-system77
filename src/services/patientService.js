const API_URL = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');
const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

export const patientService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/patients`, { headers: authHeaders() });
    return res.json();
  },
  getById: async (id) => {
    const res = await fetch(`${API_URL}/patients/${id}`, { headers: authHeaders() });
    return res.json();
  },
  create: async (data) => {
    const res = await fetch(`${API_URL}/patients`, {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id, data) => {
    const res = await fetch(`${API_URL}/patients/${id}`, {
      method: 'PUT', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/patients/${id}`, { method: 'DELETE', headers: authHeaders() });
    return res.json();
  }
};
