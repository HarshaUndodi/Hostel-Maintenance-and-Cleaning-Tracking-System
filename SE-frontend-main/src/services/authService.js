import api from '../utils/axiosConfig';

export const authService = {
  studentLogin: async (room_no, password, hostelName) => {
    // Pass hostelName to the backend
    const response = await api.post('/students/login', { room_no, password, hostelName });
    return response.data;
  },

  adminLogin: async (username, password, hostelName) => {
    const response = await api.post('/admin/login', { username, password, hostelName });
    return response.data;
  },

  logout: async () => {
    try {
      await api.post('/students/logout');
    } catch (e) {
      await api.post('/admin/logout');
    }
  },

  getCurrentUser: async () => {
    const response = await api.get('/students/dashboard');
    return response.data;
  },

  getAdminDashboard: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },
};

export default authService;
