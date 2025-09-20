// API client for frontend-backend communication

const API_BASE = '/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  const data = await response.json();
  
  if (!response.ok) {
    console.error('API Error:', {
      status: response.status,
      statusText: response.statusText,
      data
    });
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  
  return data;
};

// Auth API
export const authAPI = {
  signup: async (userData: { name: string; email: string; password: string }) => {
    const response = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials: { email: string; password: string }) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  getMe: async () => {
    const response = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Profile API
export const profileAPI = {
  getMyProfile: async () => {
    const response = await fetch(`${API_BASE}/alumni/profile`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  updateProfile: async (profileData: any) => {
    const url = `${API_BASE}/alumni/profile`;
    console.log('API: Updating profile with data:', profileData);
    console.log('API: URL:', url);
    console.log('API: Headers:', getAuthHeaders());
    
    const response = await fetch(url, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData),
    });
    
    console.log('API: Response status:', response.status);
    console.log('API: Response headers:', response.headers);
    return handleResponse(response);
  },

  getPublicProfile: async (userId: string) => {
    const response = await fetch(`${API_BASE}/alumni/profile/${userId}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Events API
export const eventsAPI = {
  getEvents: async (filters?: { type?: string; upcoming?: boolean }) => {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.upcoming !== undefined) params.append('upcoming', filters.upcoming.toString());
    
    const response = await fetch(`${API_BASE}/alumni/events?${params}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getEventById: async (eventId: string) => {
    const response = await fetch(`${API_BASE}/alumni/events/${eventId}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  rsvpEvent: async (eventId: string) => {
    const response = await fetch(`${API_BASE}/alumni/events/${eventId}/rsvp`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Auth utilities
export const authUtils = {
  setToken: (token: string) => {
    localStorage.setItem('token', token);
  },

  getToken: () => {
    return localStorage.getItem('token');
  },

  removeToken: () => {
    localStorage.removeItem('token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};
