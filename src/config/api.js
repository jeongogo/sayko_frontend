// API Configuration
export const API_CONFIG = {
  // Update this URL to match your backend server
  BASE_URL: __DEV__ ? 'http://localhost:4000/api' : 'https://your-production-api.com/api',
  
  // API Endpoints
  ENDPOINTS: {
    AUTH: {
      SIGNUP: '/auth/signup',
      SIGNIN: '/auth/signin', 
      SIGNOUT: '/auth/signout',
      ME: '/auth/me',
    },
    NEWS: {
      TODAY: '/news/today',
      SEARCH: '/news/search',
    },
    FAVORITES: {
      GET: '/favorites',
      ADD_VOCABULARY: '/favorites/vocabulary',
      ADD_SENTENCE: '/favorites/sentence',
      REMOVE: '/favorites',
    },
    PROGRESS: {
      GET: '/progress',
      UPDATE: '/progress',
      QUIZ_RESULT: '/progress/quiz',
    },
  },
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
};