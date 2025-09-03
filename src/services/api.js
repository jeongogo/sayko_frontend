import axios from 'axios';

// React Native 플랫폼별 URL 설정
// Android 에뮬레이터: 10.0.2.2
// iOS 시뮬레이터: localhost
// 물리 기기: 실제 IP 주소
const BASE_URL = 'http://10.0.2.2:4000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// API 요청 로깅을 위한 인터셉터 추가
api.interceptors.request.use(
  (config) => {
    console.log('🚀 API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
    });
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', {
      status: response.status,
      url: response.config.url,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
    });
    return Promise.reject(error);
  }
);

export const newsApi = {
  getTodayNews: async () => {
    const response = await api.get('/news/today');
    return response.data;
  },

  getArticleById: async (id) => {
    const response = await api.get(`/news/article/${id}`);
    return response.data;
  },
};

export const learningApi = {
  explainWord: async (word, context) => {
    const response = await api.post('/learning/explain-word', { word, context });
    return response.data;
  },

  translateText: async (text, targetLanguage = 'en') => {
    const response = await api.post('/learning/translate', { text, targetLanguage });
    return response.data;
  },

  generateQuiz: async (articleId) => {
    const response = await api.post('/learning/generate-quiz', { articleId });
    return response.data;
  },
};

export default api;