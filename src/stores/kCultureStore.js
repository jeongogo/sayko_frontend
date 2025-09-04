import { create } from 'zustand';

const useKCultureStore = create((set, get) => ({
  // State
  selectedItem: null,
  translation: '',
  quizAnswers: {},
  favorites: [],

  // K-Culture content data
  kCultureContent: [
    {
      id: 'kculture_1',
      title: 'K-Pop 한류의 시작',
      category: 'music',
      summary: 'BTS와 블랙핑크로 시작된 전 세계 K-Pop 열풍',
      content: 'K-Pop은 한국 대중음악을 뜻하며, 전 세계적으로 큰 인기를 얻고 있습니다. BTS, 블랙핑크, 뉴진스 등의 그룹들이 빌보드 차트에 오르며 한국 문화를 전 세계에 알리고 있습니다.',
      difficulty: 'beginner',
      keywords: ['K-Pop', 'BTS', '블랙핑크', '한류', '빌보드'],
      trending: true
    },
    {
      id: 'kculture_2',
      title: 'K-드라마의 매력',
      category: 'drama',
      summary: '오징어 게임부터 사랑의 불시착까지',
      content: '한국 드라마는 감동적인 스토리와 뛰어난 연출로 전 세계 시청자들을 사로잡고 있습니다. 넷플릭스를 통해 오징어 게임, 사랑의 불시착, 킹덤 등이 해외에서 큰 성공을 거두었습니다.',
      difficulty: 'intermediate',
      keywords: ['K-드라마', '오징어 게임', '사랑의 불시착', '넷플릭스', '한류'],
      trending: true
    },
    {
      id: 'kculture_3',
      title: 'K-뷰티의 세계',
      category: 'beauty',
      summary: '세계를 사로잡은 한국 화장품과 스킨케어',
      content: '한국의 뷰티 산업은 혁신적인 제품과 스킨케어 루틴으로 전 세계적으로 인정받고 있습니다. 10단계 스킨케어, 쿠션 파운데이션, BB크림 등이 K-뷰티의 대표적인 트렌드입니다.',
      difficulty: 'intermediate',
      keywords: ['K-뷰티', '스킨케어', '쿠션 파운데이션', 'BB크림', '10단계'],
      trending: false
    },
    {
      id: 'kculture_4',
      title: 'K-푸드 열풍',
      category: 'food',
      summary: '김치, 불고기, 치킨에서 시작된 한식의 세계화',
      content: '한국 음식은 건강하고 맛있는 요리로 세계인들의 사랑을 받고 있습니다. 김치, 불고기, 비빔밥은 물론 최근에는 한국 치킨, 떡볶이, 한국 라면까지 인기를 끌고 있습니다.',
      difficulty: 'beginner',
      keywords: ['K-푸드', '김치', '불고기', '비빔밥', '떡볶이'],
      trending: true
    },
    {
      id: 'kculture_5',
      title: 'K-패션 스타일',
      category: 'fashion',
      summary: '서울 패션위크와 한국 스트리트 패션',
      content: '한국 패션은 독특하고 세련된 스타일로 주목받고 있습니다. 명동, 홍대, 강남의 스트리트 패션부터 한국 디자이너들의 하이패션까지 다양한 매력을 보여주고 있습니다.',
      difficulty: 'intermediate',
      keywords: ['K-패션', '서울 패션위크', '스트리트 패션', '명동', '홍대'],
      trending: false
    },
    {
      id: 'kculture_6',
      title: '한국 게임 문화',
      category: 'gaming',
      summary: '리그 오브 레전드부터 모바일 게임까지',
      content: '한국은 e스포츠와 게임 문화의 선진국입니다. 리그 오브 레전드, 스타크래프트 같은 PC방 문화부터 최근의 모바일 게임까지 다양한 게임 문화를 즐기고 있습니다.',
      difficulty: 'advanced',
      keywords: ['e스포츠', '리그 오브 레전드', 'PC방', '모바일 게임', '스타크래프트'],
      trending: true
    }
  ],

  // Actions
  setSelectedItem: (item) => set({ selectedItem: item }),
  setTranslation: (translation) => set({ translation }),
  setQuizAnswers: (answers) => set({ quizAnswers: answers }),
  
  updateQuizAnswer: (questionIndex, answerIndex) => {
    const currentAnswers = get().quizAnswers;
    set({ 
      quizAnswers: { 
        ...currentAnswers, 
        [questionIndex]: answerIndex 
      } 
    });
  },

  // Get content by ID
  getContentById: (id) => {
    return get().kCultureContent.find(item => item.id === id);
  },

  // Get trending content
  getTrendingContent: () => {
    return get().kCultureContent.filter(item => item.trending);
  },

  // Get content by category
  getContentByCategory: (category) => {
    return get().kCultureContent.filter(item => item.category === category);
  },

  // Translation functions
  getTranslation: (content) => {
    const translations = {
      'K-Pop은 한국 대중음악을 뜻하며, 전 세계적으로 큰 인기를 얻고 있습니다. BTS, 블랙핑크, 뉴진스 등의 그룹들이 빌보드 차트에 오르며 한국 문화를 전 세계에 알리고 있습니다.': 
        'K-Pop refers to Korean popular music and has gained huge popularity worldwide. Groups like BTS, BLACKPINK, and NewJeans have topped the Billboard charts, introducing Korean culture to the world.',
      
      '한국 드라마는 감동적인 스토리와 뛰어난 연출로 전 세계 시청자들을 사로잡고 있습니다. 넷플릭스를 통해 오징어 게임, 사랑의 불시착, 킹덤 등이 해외에서 큰 성공을 거두었습니다.':
        'Korean dramas captivate viewers worldwide with touching stories and excellent direction. Through Netflix, shows like Squid Game, Crash Landing on You, and Kingdom have achieved great success overseas.',
      
      '한국의 뷰티 산업은 혁신적인 제품과 스킨케어 루틴으로 전 세계적으로 인정받고 있습니다. 10단계 스킨케어, 쿠션 파운데이션, BB크림 등이 K-뷰티의 대표적인 트렌드입니다.':
        'Korea\'s beauty industry is globally recognized for innovative products and skincare routines. The 10-step skincare routine, cushion foundation, and BB cream are representative trends of K-beauty.',
      
      '한국 음식은 건강하고 맛있는 요리로 세계인들의 사랑을 받고 있습니다. 김치, 불고기, 비빔밥은 물론 최근에는 한국 치킨, 떡볶이, 한국 라면까지 인기를 끌고 있습니다.':
        'Korean food is beloved worldwide for its healthy and delicious cuisine. Not only kimchi, bulgogi, and bibimbap, but recently Korean fried chicken, tteokbokki, and Korean ramen are also gaining popularity.',
      
      '한국 패션은 독특하고 세련된 스타일로 주목받고 있습니다. 명동, 홍대, 강남의 스트리트 패션부터 한국 디자이너들의 하이패션까지 다양한 매력을 보여주고 있습니다.':
        'Korean fashion is gaining attention for its unique and sophisticated style. From street fashion in Myeongdong, Hongdae, and Gangnam to high fashion by Korean designers, it shows various charms.',
      
      '한국은 e스포츠와 게임 문화의 선진국입니다. 리그 오브 레전드, 스타크래프트 같은 PC방 문화부터 최근의 모바일 게임까지 다양한 게임 문화를 즐기고 있습니다.':
        'Korea is a leading country in esports and gaming culture. From PC bang culture with games like League of Legends and StarCraft to recent mobile games, various gaming cultures are enjoyed.'
    };
    
    return translations[content] || 'Translation will be available soon.';
  },

  // Quiz questions for each content
  getQuizQuestions: (itemId) => {
    const quizData = {
      'kculture_1': [
        {
          question: 'BTS와 블랙핑크는 어떤 차트에 올랐나요?',
          options: ['빌보드 차트', '멜론 차트', '가온 차트', '유튜브 차트'],
          correctAnswer: 0
        },
        {
          question: 'K-Pop은 무엇을 의미하나요?',
          options: ['Korean Pop', '한국 대중음악', 'Korean Popular music', '모든 답이 정답'],
          correctAnswer: 3
        }
      ],
      'kculture_2': [
        {
          question: '오징어 게임은 어떤 플랫폼에서 성공했나요?',
          options: ['유튜브', '넷플릭스', '웨이브', 'TV조선'],
          correctAnswer: 1
        },
        {
          question: '한국 드라마의 특징은 무엇인가요?',
          options: ['감동적인 스토리', '뛰어난 연출', '두 가지 모두', '액션 장면'],
          correctAnswer: 2
        }
      ],
      'kculture_3': [
        {
          question: 'K-뷰티의 대표적인 스킨케어 루틴은?',
          options: ['5단계', '10단계', '15단계', '20단계'],
          correctAnswer: 1
        }
      ],
      'kculture_4': [
        {
          question: '한국 음식 중 발효식품은?',
          options: ['불고기', '비빔밥', '김치', '떡볶이'],
          correctAnswer: 2
        }
      ],
      'kculture_5': [
        {
          question: '한국의 대표적인 패션 거리는?',
          options: ['명동, 홍대, 강남', '이태원, 압구정', '신촌, 건대', '성수, 연남'],
          correctAnswer: 0
        }
      ],
      'kculture_6': [
        {
          question: '한국 게임 문화의 특징은?',
          options: ['PC방 문화', 'e스포츠', '모바일 게임', '모든 답이 정답'],
          correctAnswer: 3
        }
      ]
    };
    
    return quizData[itemId] || [];
  },

  // Vocabulary for each content
  getVocabulary: (itemId) => {
    const vocabData = {
      'kculture_1': [
        { korean: '한류', romanization: 'han-ryu', meaning: 'Korean Wave, popularity of Korean culture' },
        { korean: '대중음악', romanization: 'dae-jung-eum-ak', meaning: 'popular music' },
        { korean: '빌보드', romanization: 'bil-bo-deu', meaning: 'Billboard (music chart)' }
      ],
      'kculture_2': [
        { korean: '드라마', romanization: 'deu-ra-ma', meaning: 'drama, TV series' },
        { korean: '감동적인', romanization: 'gam-dong-jeok-in', meaning: 'touching, moving' },
        { korean: '연출', romanization: 'yeon-chul', meaning: 'direction, production' }
      ],
      'kculture_3': [
        { korean: '뷰티', romanization: 'byu-ti', meaning: 'beauty' },
        { korean: '스킨케어', romanization: 'seu-kin-ke-eo', meaning: 'skincare' },
        { korean: '화장품', romanization: 'hwa-jang-pum', meaning: 'cosmetics' }
      ],
      'kculture_4': [
        { korean: '한식', romanization: 'han-sik', meaning: 'Korean food' },
        { korean: '발효', romanization: 'bal-hyo', meaning: 'fermentation' },
        { korean: '매콤한', romanization: 'mae-kom-han', meaning: 'spicy and sweet' }
      ],
      'kculture_5': [
        { korean: '패션', romanization: 'pae-syeon', meaning: 'fashion' },
        { korean: '스트리트', romanization: 'seu-teu-ri-teu', meaning: 'street' },
        { korean: '세련된', romanization: 'se-ryeon-doen', meaning: 'sophisticated, refined' }
      ],
      'kculture_6': [
        { korean: 'e스포츠', romanization: 'i-seu-po-cheu', meaning: 'esports' },
        { korean: 'PC방', romanization: 'pi-si-bang', meaning: 'PC bang, internet cafe' },
        { korean: '게임', romanization: 'ge-im', meaning: 'game' }
      ]
    };
    
    return vocabData[itemId] || [];
  },

  // Add to favorites
  addToFavorites: (item) => {
    const currentFavorites = get().favorites;
    if (!currentFavorites.find(fav => fav.id === item.id)) {
      set({ favorites: [...currentFavorites, item] });
    }
  },

  // Remove from favorites
  removeFromFavorites: (itemId) => {
    const currentFavorites = get().favorites;
    set({ favorites: currentFavorites.filter(fav => fav.id !== itemId) });
  },

  // Check if item is favorite
  isFavorite: (itemId) => {
    return get().favorites.some(fav => fav.id === itemId);
  },

  // Reset store
  reset: () => set({
    selectedItem: null,
    translation: '',
    quizAnswers: {},
    favorites: []
  })
}));

export default useKCultureStore;