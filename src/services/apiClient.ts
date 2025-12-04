import axios from 'axios';

// Use HTTPS or configure your app to allow HTTP (cleartextTraffic)
const BASE_URL = 'http://3.7.81.243/projects/plie-api/public/api';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // Increased timeout
  headers: {
    'Content-Type': 'multipart/form-data',
    'Accept': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  config => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    // You can add auth token here if needed
    const token = ''; // Get from storage if available
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  response => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  error => {
    // Handle errors globally
    if (error.response) {
      // Server responded with error
      console.error('API Error Response:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('API Network Error:', error.message);
    } else {
      // Something else happened
      console.error('API Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
