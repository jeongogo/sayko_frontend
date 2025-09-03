import { API_CONFIG } from '../config/api';

export class APIError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.code = code;
  }
}

export const makeAPIRequest = async (endpoint, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    clearTimeout(timeoutId);

    const result = await response.json();

    if (!response.ok) {
      throw new APIError(
        result.message || `HTTP Error: ${response.status}`,
        response.status,
        result.code
      );
    }

    return result;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new APIError('Request timeout');
    }
    
    if (error instanceof APIError) {
      throw error;
    }
    
    // Network error or other fetch errors
    throw new APIError(
      'Network error. Please check your internet connection.',
      0,
      'NETWORK_ERROR'
    );
  }
};

export const getAuthHeaders = (token) => ({
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json',
});