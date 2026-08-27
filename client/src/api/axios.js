import axios from 'axios';
import { mockApiHandler } from './mockService';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('wanderlust_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Client-side Mock Adapter interceptor for 100% standalone frontend execution
api.interceptors.request.use(async (config) => {
  // If in standalone frontend mode or backend is absent, fulfill via mockService
  const mockResponse = await mockApiHandler(config);
  config.adapter = () =>
    Promise.resolve({
      data: mockResponse.data,
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
      request: {},
    });
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export default api;
