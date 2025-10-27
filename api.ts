// API Configuration and Service Functions

const API_BASE_URL = 'http://localhost:3001/api';

// Helper function for API calls
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API call failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication APIs
export const authAPI = {
  register: async (username: string, email: string, password: string) => {
    return apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
  },

  login: async (email: string, password: string) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  googleVerify: async (email: string, name: string, googleId: string) => {
    return apiCall('/auth/google/verify', {
      method: 'POST',
      body: JSON.stringify({ email, name, googleId }),
    });
  },
};

// User APIs
export const userAPI = {
  getProfile: async (userId: number) => {
    return apiCall(`/users/${userId}`);
  },

  updateProfile: async (userId: number, username: string, email: string) => {
    return apiCall(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify({ username, email }),
    });
  },
};

// Content APIs
export const contentAPI = {
  getUserContent: async (userId: number) => {
    return apiCall(`/content/user/${userId}`);
  },

  saveContent: async (userId: number, type: string, description: string, url: string) => {
    return apiCall('/content/save', {
      method: 'POST',
      body: JSON.stringify({ userId, type, description, url }),
    });
  },

  deleteContent: async (contentId: number) => {
    return apiCall(`/content/${contentId}`, {
      method: 'DELETE',
    });
  },
};

// Feedback APIs
export const feedbackAPI = {
  getAllFeedback: async () => {
    return apiCall('/feedback');
  },

  submitFeedback: async (
    userId: number | null,
    name: string,
    email: string,
    category: string,
    rating: number,
    message: string
  ) => {
    return apiCall('/feedback/submit', {
      method: 'POST',
      body: JSON.stringify({ userId, name, email, category, rating, message }),
    });
  },
};

// Subscription APIs
export const subscriptionAPI = {
  getUserSubscription: async (userId: number) => {
    return apiCall(`/subscription/user/${userId}`);
  },

  updateSubscription: async (userId: number, planType: string, status: string) => {
    return apiCall('/subscription/update', {
      method: 'POST',
      body: JSON.stringify({ userId, planType, status }),
    });
  },
};

export default {
  auth: authAPI,
  user: userAPI,
  content: contentAPI,
  feedback: feedbackAPI,
  subscription: subscriptionAPI,
};
