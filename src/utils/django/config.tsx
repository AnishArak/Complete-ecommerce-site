/**
 * Django API Configuration
 * 
 * This file contains configuration for connecting the React frontend
 * to the Django REST API backend.
 */

// Django API Base URL
export const DJANGO_API_URL =
  import.meta.env.VITE_DJANGO_API_URL || 'http://localhost:8000/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  signup: `${DJANGO_API_URL}/auth/signup/`,
  login: `${DJANGO_API_URL}/auth/token/`,
  refreshToken: `${DJANGO_API_URL}/auth/token/refresh/`,
  profile: `${DJANGO_API_URL}/auth/profile/`,
  
  // Cars
  cars: `${DJANGO_API_URL}/cars/`,
  carDetail: (id: number) => `${DJANGO_API_URL}/cars/${id}/`,
  featuredCars: `${DJANGO_API_URL}/cars/featured/`,
  brands: `${DJANGO_API_URL}/cars/brands/`,
  
  // Services
  services: `${DJANGO_API_URL}/services/`,
  serviceDetail: (id: number) => `${DJANGO_API_URL}/services/${id}/`,
  
  // Orders
  orders: `${DJANGO_API_URL}/orders/`,
  orderDetail: (id: number) => `${DJANGO_API_URL}/orders/${id}/`,
  
  // Bookings
  bookings: `${DJANGO_API_URL}/bookings/`,
  bookingDetail: (id: number) => `${DJANGO_API_URL}/bookings/${id}/`,
};

// Helper function to get auth headers
export const getAuthHeaders = (token?: string) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// Helper function to handle API errors
export const handleApiError = (error: any) => {
  if (error.response) {
    // Server responded with error
    const message = error.response.data?.error || 
                    error.response.data?.detail ||
                    'An error occurred';
    return message;
  } else if (error.request) {
    // Request made but no response
    return 'No response from server. Please check if the backend is running.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

// Helper to store/retrieve JWT tokens
export const tokenStorage = {
  setTokens: (access: string, refresh: string) => {
    localStorage.setItem('access_token', access);
    localStorage.setItem('refresh_token', refresh);
  },
  
  getAccessToken: () => localStorage.getItem('access_token'),
  
  getRefreshToken: () => localStorage.getItem('refresh_token'),
  
  clearTokens: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};
