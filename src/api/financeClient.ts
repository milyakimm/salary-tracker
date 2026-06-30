const API_BASE = '/.netlify/functions';

export const authApi = {
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth`, {
      method: 'POST',
      body: JSON.stringify({ action: 'login', email, password }),
    });
    return res.json();
  },
  register: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth`, {
      method: 'POST',
      body: JSON.stringify({ action: 'register', email, password }),
    });
    return res.json();
  }
};

export const financeApi = {
  getData: async (resource, token) => {
    const res = await fetch(`${API_BASE}/finance`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ resource }),
    });
    return res.json();
  },
  saveData: async (resource, data, token) => {
    await fetch(`${API_BASE}/finance`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ resource, data }),
    });
  }
};
