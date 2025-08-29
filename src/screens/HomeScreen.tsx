import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Animated,
} from 'react-native';
import { NewsArticle, WordExplanation } from '../types';
import { newsApi, learningApi } from '../services/api';
import Header from '../components/Header';
import ProgressSection from '../components/ProgressSection';
import KoreanReadingSection from '../components/KoreanReadingSection';
import TranslationChallenge from '../components/TranslationChallenge';
import VocabularyCards from '../components/VocabularyCards';
import QuizSection from '../components/QuizSection';
import AchievementSection from '../components/AchievementSection';
import CelebrationAnimation from '../components/CelebrationAnimation';
import WordModal from '../components/WordModal';

interface Props {
  navigation: any;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedWord, setSelectedWord] = useState<string>('');
  const [wordExplanation, setWordExplanation] = useState<WordExplanation | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [wordLoading, setWordLoading] = useState(false);
  const [translation, setTranslation] = useState<string>('');
  const [quizAnswers, setQuizAnswers] = useState<{[key: number]: number}>({});
  const [completedSections, setCompletedSections] = useState<{[key: string]: boolean}>({});
  const [currentStreak, setCurrentStreak] = useState(1);
  const [totalXP, setTotalXP] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const progressAnimation = new Animated.Value(0);
  const celebrationAnimation = new Animated.Value(0);

  useEffect(() => {
    fetchTodayNews();
  }, []);

  const fetchTodayNews = async () => {
    try {
      setLoading(true);
      const data = await newsApi.getTodayNews();
      if (data.length > 0) {
        setArticle(data[0]);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      setArticle({
        id: 'mock_1',
        title: '한국 경제, 새로운 성장 동력 찾아',
        content: '한국 경제가 새로운 성장 동력을 찾기 위해 다양한 노력을 기울이고 있습니다. 정부는 혁신 기술과 창업 지원을 통해 경제 활력을 높이고자 합니다.',
        summary: '한국 경제의 새로운 성장 동력 모색에 관한 뉴스',
        url: 'https://example.com/news/1',
        publishedAt: new Date(),
        source: 'Korean Times',
        difficulty: 'intermediate',
        keywords: ['경제', '성장', '혁신', '창업']
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWordPress = async (word: string) => {
    try {
      setWordLoading(true);
      setSelectedWord(word);
      const explanation = await learningApi.explainWord(word, article?.content || '');
      setWordExplanation(explanation);
      setModalVisible(true);
    } catch (error) {
      console.error('Error explaining word:', error);
      Alert.alert('Error', 'Failed to get word explanation.');
    } finally {
      setWordLoading(false);
    }
  };

  const handleTranslate = async () => {
    if (!article) return;
    try {
      setWordLoading(true);
      const result = await learningApi.translateText(article.content, 'en');
      setTranslation(result.translation);
      
      setCompletedSections(prev => ({ ...prev, translation: true }));
      setTotalXP(prev => prev + 50);
      triggerCelebration('Great translation! +50 XP');
      updateProgress();
    } catch (error) {
      console.error('Translation error:', error);
      Alert.alert('Error', 'Translation failed.');
    } finally {
      setWordLoading(false);
    }
  };

  const handleQuizAnswer = (questionIndex: number, answerIndex: number, correctAnswer: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }));
    
    if (answerIndex === correctAnswer) {
      setTotalXP(prev => prev + 25);
      setCompletedSections(prev => ({ ...prev, [`quiz_${questionIndex}`]: true }));
      triggerCelebration('Correct! +25 XP');
      updateProgress();
      
      setTimeout(() => {
        Alert.alert('🎉 Correct!', 'Well done! That\'s the right answer!');
      }, 300);
    } else {
      setTimeout(() => {
        Alert.alert('❌ Wrong!', 'Try again and read the text carefully!');
      }, 300);
    }
  };
  
  const triggerCelebration = (message: string) => {
    setShowCelebration(true);
    Animated.sequence([
      Animated.timing(celebrationAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(celebrationAnimation, {
        toValue: 0,
        duration: 300,
        delay: 1500,
        useNativeDriver: true,
      }),
    ]).start(() => setShowCelebration(false));
  };
  
  const updateProgress = () => {
    const totalSections = 4;
    const completed = Object.keys(completedSections).length;
    const progressPercent = Math.min((completed / totalSections) * 100, 100);
    
    Animated.timing(progressAnimation, {
      toValue: progressPercent,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };
  
  const handleVocabCardPress = (word: string) => {
    setCompletedSections(prev => ({ ...prev, [`vocab_${word}`]: true }));
    setTotalXP(prev => prev + 10);
    handleWordPress(word);
    updateProgress();
  };

  const mockVocabulary = [
    { korean: '경제', romanization: 'gyeong-je', meaning: 'economy' },
    { korean: '성장', romanization: 'seong-jang', meaning: 'growth' },
    { korean: '혁신', romanization: 'hyeok-sin', meaning: 'innovation' },
    { korean: '창업', romanization: 'chang-eop', meaning: 'startup, entrepreneurship' }
  ];

  const mockQuizQuestions = [
    {
      question: 'What is the main topic of this article?',
      options: ['Korean economic growth', 'Political reform', 'Cultural events', 'Technology trends'],
      correctAnswer: 0
    },
    {
      question: 'Which word means "innovation" in Korean?',
      options: ['혁신', '성장', '경제', '창업'],
      correctAnswer: 0
    }
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.loadingText}>Loading today's Korean news...</Text>
      </View>
    );
  }

  if (!article) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>No news available today</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchTodayNews}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header currentStreak={currentStreak} totalXP={totalXP} />
      <ProgressSection progressAnimation={progressAnimation} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Featured News Card */}
        <View style={styles.newsCard}>
          <View style={styles.cardHeader}>
            <View style={styles.newsIcon}>
              <Text style={styles.newsEmoji}>📰</Text>
            </View>
            <View style={styles.cardHeaderText}>
              <Text style={styles.cardTitle}>Today's News</Text>
              <Text style={styles.cardSource}>{article.source}</Text>
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>LEVEL 2</Text>
            </View>
          </View>

          <View style={styles.articleTitleContainer}>
            <Text style={styles.articleTitle}>{article.title}</Text>
            <View style={styles.titleUnderline} />
          </View>
        </View>

        <KoreanReadingSection 
          article={article} 
          onWordPress={handleWordPress}
        />
        
        <TranslationChallenge 
          onTranslate={handleTranslate}
          wordLoading={wordLoading}
          translation={translation}
        />
        
        <VocabularyCards 
          vocabulary={mockVocabulary}
          completedSections={completedSections}
          onCardPress={handleVocabCardPress}
        />
        
        <QuizSection 
          questions={mockQuizQuestions}
          quizAnswers={quizAnswers}
          onAnswerPress={handleQuizAnswer}
        />
        
        <AchievementSection completedSections={completedSections} />
        
        <View style={styles.bottomSpacing} />
      </ScrollView>

      <CelebrationAnimation 
        isVisible={showCelebration}
        animation={celebrationAnimation}
      />
      
      <WordModal 
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedWord={selectedWord}
        wordExplanation={wordExplanation}
        loading={wordLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4A90E2',
    textAlign: 'center',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 16,
    color: '#8E8E8E',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  newsCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  newsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  newsEmoji: {
    fontSize: 24,
  },
  cardHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  cardSource: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  levelBadge: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  articleTitleContainer: {
    marginBottom: 20,
  },
  articleTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    lineHeight: 30,
    marginBottom: 8,
  },
  titleUnderline: {
    width: 60,
    height: 3,
    backgroundColor: '#4A90E2',
    borderRadius: 2,
  },
  bottomSpacing: {
    height: 60,
  },
});

export default HomeScreen;