import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create axios instance
const api = axios.create({
  baseURL: process.env.API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('userData');
      // You can dispatch logout action here if needed
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  sendOTP: async (phoneNumber) => {
    const response = await api.post('/auth/send-otp', { phoneNumber });
    return { success: true, ...response };
  },

  verifyOTP: async (phoneNumber, otp) => {
    const response = await api.post('/auth/verify-otp', { phoneNumber, otp });
    return response;
  },

  completeProfile: async (profileData) => {
    const response = await api.post('/auth/complete-profile', profileData);
    return response;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response;
  },

  refreshToken: async () => {
    const response = await api.post('/auth/refresh-token');
    return response;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    return response;
  },
};

// User API
export const userAPI = {
  updateProfile: async (profileData) => {
    const response = await api.put('/users/profile', profileData);
    return response;
  },

  uploadProfilePicture: async (imageData) => {
    const formData = new FormData();
    formData.append('profilePicture', imageData);
    
    const response = await api.post('/users/profile-picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response;
  },

  getUsers: async (params = {}) => {
    const response = await api.get('/users', { params });
    return response;
  },

  followUser: async (userId) => {
    const response = await api.post(`/users/${userId}/follow`);
    return response;
  },

  unfollowUser: async (userId) => {
    const response = await api.delete(`/users/${userId}/follow`);
    return response;
  },
};

// Feed API
export const feedAPI = {
  getFeeds: async (params = {}) => {
    const response = await api.get('/feeds', { params });
    return response;
  },

  createPost: async (postData) => {
    const formData = new FormData();
    
    // Add text content
    formData.append('content', postData.content);
    formData.append('category', postData.category || 'general');
    
    // Add tags
    if (postData.tags) {
      postData.tags.forEach(tag => {
        formData.append('tags[]', tag);
      });
    }
    
    // Add media files
    if (postData.media) {
      postData.media.forEach((media, index) => {
        formData.append(`media[${index}][type]`, media.type);
        formData.append(`media[${index}][file]`, media.file);
      });
    }
    
    const response = await api.post('/feeds', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response;
  },

  likePost: async (postId) => {
    const response = await api.post(`/feeds/${postId}/like`);
    return response;
  },

  unlikePost: async (postId) => {
    const response = await api.delete(`/feeds/${postId}/like`);
    return response;
  },

  commentPost: async (postId, comment) => {
    const response = await api.post(`/feeds/${postId}/comments`, { content: comment });
    return response;
  },

  deleteComment: async (postId, commentId) => {
    const response = await api.delete(`/feeds/${postId}/comments/${commentId}`);
    return response;
  },

  sharePost: async (postId, platform) => {
    const response = await api.post(`/feeds/${postId}/share`, { platform });
    return response;
  },

  savePost: async (postId) => {
    const response = await api.post(`/feeds/${postId}/save`);
    return response;
  },

  unsavePost: async (postId) => {
    const response = await api.delete(`/feeds/${postId}/save`);
    return response;
  },

  getSavedPosts: async () => {
    const response = await api.get('/feeds/saved');
    return response;
  },

  deletePost: async (postId) => {
    const response = await api.delete(`/feeds/${postId}`);
    return response;
  },
};

// Sadhana API
export const sadhanaAPI = {
  getTodaySadhana: async () => {
    const response = await api.get('/sadhana/today');
    return response;
  },

  updateSadhana: async (sadhanaData) => {
    const response = await api.post('/sadhana', sadhanaData);
    return response;
  },

  getSadhanaHistory: async (params = {}) => {
    const response = await api.get('/sadhana/history', { params });
    return response;
  },

  getSadhanaStats: async () => {
    const response = await api.get('/sadhana/stats');
    return response;
  },

  getMuhurtas: async (date) => {
    const response = await api.get('/sadhana/muhurtas', { params: { date } });
    return response;
  },
};

// Family Tree API
export const familyTreeAPI = {
  getFamilyTree: async () => {
    const response = await api.get('/family-tree');
    return response;
  },

  createFamilyTree: async (familyData) => {
    const response = await api.post('/family-tree', familyData);
    return response;
  },

  addFamilyMember: async (memberData) => {
    const response = await api.post('/family-tree/members', memberData);
    return response;
  },

  updateFamilyMember: async (memberName, memberData) => {
    const response = await api.put(`/family-tree/members/${memberName}`, memberData);
    return response;
  },

  removeFamilyMember: async (memberName) => {
    const response = await api.delete(`/family-tree/members/${memberName}`);
    return response;
  },

  addRelationship: async (relationshipData) => {
    const response = await api.post('/family-tree/relationships', relationshipData);
    return response;
  },

  updatePrivacy: async (privacyData) => {
    const response = await api.put('/family-tree/privacy', privacyData);
    return response;
  },
};

// Events API
export const eventAPI = {
  getEvents: async (params = {}) => {
    const response = await api.get('/events', { params });
    return response;
  },

  getEvent: async (eventId) => {
    const response = await api.get(`/events/${eventId}`);
    return response;
  },

  createEvent: async (eventData) => {
    const response = await api.post('/events', eventData);
    return response;
  },

  updateEvent: async (eventId, eventData) => {
    const response = await api.put(`/events/${eventId}`, eventData);
    return response;
  },

  deleteEvent: async (eventId) => {
    const response = await api.delete(`/events/${eventId}`);
    return response;
  },

  registerForEvent: async (eventId) => {
    const response = await api.post(`/events/${eventId}/register`);
    return response;
  },

  unregisterFromEvent: async (eventId) => {
    const response = await api.delete(`/events/${eventId}/register`);
    return response;
  },
};

// Sevas API
export const sevasAPI = {
  getSevas: async () => {
    const response = await api.get('/sevas');
    return response;
  },

  bookSeva: async (sevaData) => {
    const response = await api.post('/sevas/book', sevaData);
    return response;
  },

  getMySevas: async () => {
    const response = await api.get('/sevas/my-sevas');
    return response;
  },

  cancelSeva: async (sevaId) => {
    const response = await api.delete(`/sevas/${sevaId}`);
    return response;
  },
};

// Admin API
export const adminAPI = {
  getUsers: async (params = {}) => {
    const response = await api.get('/admin/users', { params });
    return response;
  },

  updateUserRole: async (userId, role) => {
    const response = await api.put(`/admin/users/${userId}/role`, { role });
    return response;
  },

  deactivateUser: async (userId) => {
    const response = await api.put(`/admin/users/${userId}/deactivate`);
    return response;
  },

  activateUser: async (userId) => {
    const response = await api.put(`/admin/users/${userId}/activate`);
    return response;
  },

  getFeedPosts: async (params = {}) => {
    const response = await api.get('/admin/feeds', { params });
    return response;
  },

  approvePost: async (postId) => {
    const response = await api.put(`/admin/feeds/${postId}/approve`);
    return response;
  },

  rejectPost: async (postId, reason) => {
    const response = await api.put(`/admin/feeds/${postId}/reject`, { reason });
    return response;
  },

  deletePost: async (postId) => {
    const response = await api.delete(`/admin/feeds/${postId}`);
    return response;
  },

  getAnalytics: async () => {
    const response = await api.get('/admin/analytics');
    return response;
  },
};

export default api;