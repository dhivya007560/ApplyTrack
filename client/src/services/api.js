import axios from 'axios';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts a clear, user-friendly error message from an Axios error object.
 */
export const getApiErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.code === 'ECONNABORTED') {
    return 'Request timed out. The backend server may be waking up—please try again.';
  }
  if (error.request) {
    return `Cannot connect to the server (${API_BASE_URL}). Please verify the backend is online and CORS allows this site.`;
  }
  return error.message || 'An unexpected error occurred.';
};

/**
 * Fetches job applications with optional search text and status filter.
 */
export const fetchApplications = async ({ search = '', status = 'All' } = {}) => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status && status !== 'All') params.status = status;

  const response = await apiClient.get('/applications', { params });
  return response.data.data;
};

/**
 * Fetches dashboard counts (total, Applied, Shortlisted, Interview, Rejected).
 */
export const fetchApplicationStats = async () => {
  const response = await apiClient.get('/applications/stats');
  return response.data.data;
};

/**
 * Creates a new job application.
 */
export const createApplication = async (payload) => {
  const response = await apiClient.post('/applications', payload);
  return response.data;
};

/**
 * Updates an existing job application by ID.
 */
export const updateApplication = async (id, payload) => {
  const response = await apiClient.put(`/applications/${id}`, payload);
  return response.data;
};

/**
 * Deletes a job application by ID.
 */
export const deleteApplication = async (id) => {
  const response = await apiClient.delete(`/applications/${id}`);
  return response.data;
};

export default apiClient;
