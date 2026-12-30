import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
};

// ── Public ────────────────────────────────────────────
export const publicAPI = {
  getAvailableDonations: (city, category) =>
    API.get('/donations/public', { params: { city, category } }),
  getDonation: (id) => API.get(`/donations/public/${id}`),
  getStats: () => API.get('/donations/public/stats'),
};

// ── Donor ─────────────────────────────────────────────
export const donorAPI = {
  getProfile: () => API.get('/donor/profile'),
  getStats: () => API.get('/donor/stats'),
  createDonation: (formData) =>
    API.post('/donor/donations', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  updateDonation: (id, formData) =>
    API.put(`/donor/donations/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  deleteDonation: (id) => API.delete(`/donor/donations/${id}`),
  getMyDonations: () => API.get('/donor/donations'),
  getDonation: (id) => API.get(`/donor/donations/${id}`),
  getIncomingRequests: () => API.get('/donor/requests'),
  getDonationRequests: (donationId) => API.get(`/donor/donations/${donationId}/requests`),
  approveRequest: (requestId, remarks) =>
    API.post(`/donor/requests/${requestId}/approve`, null, { params: { remarks } }),
  rejectRequest: (requestId, remarks) =>
    API.post(`/donor/requests/${requestId}/reject`, null, { params: { remarks } }),
};

// ── NGO ───────────────────────────────────────────────
export const ngoAPI = {
  getProfile: () => API.get('/ngo/profile'),
  getNgoProfile: () => API.get('/ngo/ngo-profile'),
  getStats: () => API.get('/ngo/stats'),
  getAvailableDonations: (city, category) =>
    API.get('/ngo/donations/available', { params: { city, category } }),
  getDonation: (id) => API.get(`/ngo/donations/${id}`),
  requestPickup: (donationId, message) =>
    API.post(`/ngo/donations/${donationId}/request`, { message }),
  getMyRequests: () => API.get('/ngo/requests'),
  verifyPickup: (qrCode) => API.post('/ngo/pickup/verify', null, { params: { qrCode } }),
  confirmDelivery: (requestId) => API.post(`/ngo/requests/${requestId}/delivered`),
  getTracking: (donationId) => API.get(`/ngo/donations/${donationId}/tracking`),
};

// ── Admin ─────────────────────────────────────────────
export const adminAPI = {
  getStats: () => API.get('/admin/stats'),
  getAllUsers: () => API.get('/admin/users'),
  getDonors: () => API.get('/admin/users/donors'),
  getNgos: () => API.get('/admin/users/ngos'),
  getPendingNgos: () => API.get('/admin/ngos/pending'),
  getVerifiedNgos: () => API.get('/admin/ngos/verified'),
  verifyNgo: (userId, approve, remarks) =>
    API.post(`/admin/ngos/${userId}/verify`, { approve: String(approve), remarks }),
  toggleUserStatus: (userId) => API.post(`/admin/users/${userId}/toggle-status`),
  getAllDonations: () => API.get('/admin/donations'),
};

export default API;
