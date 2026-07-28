const API_URL = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');
const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

export const userService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/users`, { headers: authHeaders() });
    return res.json();
  },
  create: async (data) => {
    const res = await fetch(`${API_URL}/users`, {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id, data) => {
    const res = await fetch(`${API_URL}/users/${id}`, {
      method: 'PUT', headers: authHeaders(), body: JSON.stringify(data)
    });
    return res.json();
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE', headers: authHeaders() });
    return res.json();
  }
};
