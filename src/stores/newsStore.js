import { create } from 'zustand';
import { newsApi, learningApi } from '../services/api';

const useNewsStore = create((set, get) => ({
  // State
  article: null,
  loading: true,
  translation: '',
  quizAnswers: {},
  vocabulary: [],
  quizQuestions: [],
  loadingVocabulary: false,
  loadingQuiz: false,

  // Actions
  setArticle: (article) => set({ article }),
  setLoading: (loading) => set({ loading }),
  setTranslation: (translation) => set({ translation }),
  setQuizAnswers: (answers) => set({ quizAnswers: answers }),
  setVocabulary: (vocabulary) => set({ vocabulary }),
  setQuizQuestions: (questions) => set({ quizQuestions: questions }),
  setLoadingVocabulary: (loading) => set({ loadingVocabulary: loading }),
  setLoadingQuiz: (loading) => set({ loadingQuiz: loading }),

  updateQuizAnswer: (questionIndex, answerIndex) => {
    const currentAnswers = get().quizAnswers;
    set({ 
      quizAnswers: { 
        ...currentAnswers, 
        [questionIndex]: answerIndex 
      } 
    });
  },

  // Fetch today's news
  fetchTodayNews: async () => {
    try {
      set({ loading: true });
      const data = await newsApi.getTodayNews();
      
      if (data && data.length > 0) {
        const newsArticle = data[0];
        set({ article: newsArticle });
        
        // Fetch vocabulary for the article keywords
        if (newsArticle.keywords && newsArticle.keywords.length > 0) {
          get().fetchVocabularyForArticle(newsArticle.keywords, newsArticle.content);
        }
        
        // Generate quiz for the article
        if (newsArticle.id) {
          get().fetchQuizForArticle(newsArticle.id);
        }
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      // Use fallback data if API fails
      const fallbackArticle = {
        id: 'fallback_1',
        title: '한국 경제, 새로운 성장 동력 찾아',
        content: '한국 경제가 새로운 성장 동력을 찾기 위해 다양한 노력을 기울이고 있습니다. 정부는 혁신 기술과 창업 지원을 통해 경제 활력을 높이고자 합니다.',
        summary: '한국 경제의 새로운 성장 동력 모색',
        url: 'https://example.com/news/1',
        publishedAt: new Date(),
        source: 'SayKo News',
        difficulty: 'intermediate',
        keywords: ['경제', '성장', '혁신', '창업', '기술']
      };
      
      set({ 
        article: fallbackArticle,
        vocabulary: get().getMockVocabulary(),
        quizQuestions: get().getMockQuizQuestions()
      });
    } finally {
      set({ loading: false });
    }
  },

  // Fetch vocabulary for article
  fetchVocabularyForArticle: async (keywords, content) => {
    try {
      set({ loadingVocabulary: true });
      const vocabPromises = keywords.slice(0, 6).map(async (keyword) => {
        try {
          const result = await learningApi.explainWord(keyword, content);
          return {
            korean: keyword,
            romanization: result.pronunciation || keyword,
            meaning: result.meaning || `Definition of ${keyword}`,
            examples: result.examples || []
          };
        } catch (error) {
          console.error(`Error fetching vocabulary for ${keyword}:`, error);
          return {
            korean: keyword,
            romanization: keyword,
            meaning: `Definition of ${keyword}`,
            examples: []
          };
        }
      });
      
      const vocabData = await Promise.all(vocabPromises);
      set({ vocabulary: vocabData });
    } catch (error) {
      console.error('Error fetching vocabulary:', error);
      set({ vocabulary: get().getMockVocabulary() });
    } finally {
      set({ loadingVocabulary: false });
    }
  },

  // Fetch quiz for article
  fetchQuizForArticle: async (articleId) => {
    try {
      set({ loadingQuiz: true });
      const quizData = await learningApi.generateQuiz(articleId);
      
      if (quizData && quizData.questions) {
        const questions = quizData.questions.slice(0, 3).map((q, index) => ({
          question: q.question || `Question ${index + 1}`,
          options: q.options || ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: q.correctAnswer || 0
        }));
        set({ quizQuestions: questions });
      } else {
        set({ quizQuestions: get().getMockQuizQuestions() });
      }
    } catch (error) {
      console.error('Error fetching quiz:', error);
      set({ quizQuestions: get().getMockQuizQuestions() });
    } finally {
      set({ loadingQuiz: false });
    }
  },

  // Translate text
  translateText: async (text) => {
    try {
      const result = await learningApi.translateText(text);
      set({ translation: result });
      return result;
    } catch (error) {
      console.error('Translation error:', error);
      const fallbackTranslation = 'Translation not available';
      set({ translation: fallbackTranslation });
      return fallbackTranslation;
    }
  },

  // Mock data
  getMockVocabulary: () => [
    { korean: '외국인', romanization: 'oe-guk-in', meaning: 'foreigner, foreign person' },
    { korean: '관광객', romanization: 'gwan-gwang-gaek', meaning: 'tourist, sightseer' },
    { korean: '사상 최대치', romanization: 'sa-sang choe-dae-chi', meaning: 'all-time high, record high' },
    { korean: '경신하다', romanization: 'gyeong-sin-ha-da', meaning: 'to break (a record), to renew' },
    { korean: '면세점', romanization: 'myeon-se-jeom', meaning: 'duty-free shop' },
    { korean: '부상하다', romanization: 'bu-sang-ha-da', meaning: 'to emerge, to rise' }
  ],

  getMockQuizQuestions: () => [
    {
      question: 'What does "올다무 (OlDaMu)" refer to?',
      options: ['Three popular Korean retail chains: Olive Young, Daiso, Musinsa', 'A type of Korean food', 'A Korean fashion trend', 'A shopping district in Seoul'],
      correctAnswer: 0
    },
    {
      question: 'Fill in the blank: 외국인들이 _____ 대신 로드숍을 선택했다.',
      options: ['면세점 (duty-free shops)', '백화점 (department stores)', '마트 (supermarkets)', '시장 (traditional markets)'],
      correctAnswer: 0
    },
    {
      question: 'What does "사상 최대치를 경신했다" mean?',
      options: ['Reached an all-time high / broke a record', 'Decreased significantly', 'Remained the same', 'Started for the first time'],
      correctAnswer: 0
    }
  ],

  // Reset store
  reset: () => set({
    article: null,
    loading: true,
    translation: '',
    quizAnswers: {},
    vocabulary: [],
    quizQuestions: [],
    loadingVocabulary: false,
    loadingQuiz: false,
  })
}));

export default useNewsStore;