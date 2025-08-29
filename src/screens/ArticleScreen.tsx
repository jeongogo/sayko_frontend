import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
// LinearGradient 대신 View를 사용
import { NewsArticle, WordExplanation } from '../types';
import { learningApi } from '../services/api';

const { width } = Dimensions.get('window');

interface Props {
  route: {
    params: {
      article: NewsArticle;
    };
  };
  navigation: any;
}

const ArticleScreen: React.FC<Props> = ({ route, navigation }) => {
  const { article } = route.params;
  const [selectedWord, setSelectedWord] = useState<string>('');
  const [wordExplanation, setWordExplanation] = useState<WordExplanation | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [translation, setTranslation] = useState<string>('');
  const [quizAnswers, setQuizAnswers] = useState<{[key: number]: number}>({});

  const handleWordPress = async (word: string) => {
    try {
      setLoading(true);
      setSelectedWord(word);
      const explanation = await learningApi.explainWord(word, article.content);
      setWordExplanation(explanation);
      setModalVisible(true);
    } catch (error) {
      console.error('Error explaining word:', error);
      Alert.alert('Error', 'Failed to get word explanation.');
    } finally {
      setLoading(false);
    }
  };

  const navigateToQuiz = () => {
    navigation.navigate('Quiz', { articleId: article.id });
  };

  const handleTranslate = async () => {
    try {
      setLoading(true);
      const result = await learningApi.translateText(article.content, 'en');
      setTranslation(result.translation);
    } catch (error) {
      console.error('Translation error:', error);
      Alert.alert('Error', 'Translation failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuizAnswer = (questionIndex: number, answerIndex: number, correctAnswer: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }));
    
    if (answerIndex === correctAnswer) {
      setTimeout(() => {
        Alert.alert('🎉 Correct!', 'Well done! That\'s the right answer!');
      }, 300);
    } else {
      setTimeout(() => {
        Alert.alert('❌ Wrong!', 'Try again and read the text carefully!');
      }, 300);
    }
  };

  // Mock data for demonstration
  const mockVocabulary = [
    { korean: '외국인', romanization: 'oe-guk-in', meaning: 'foreigner, foreign person' },
    { korean: '관광객', romanization: 'gwan-gwang-gaek', meaning: 'tourist, sightseer' },
    { korean: '사상 최대치', romanization: 'sa-sang choe-dae-chi', meaning: 'all-time high, record high' },
    { korean: '경신하다', romanization: 'gyeong-sin-ha-da', meaning: 'to break (a record), to renew' }
  ];

  const mockQuizQuestions = [
    {
      question: '1. What is the main content of this article?',
      options: ['Economic growth', 'Political issues', 'Social problems', 'Cultural events'],
      correctAnswer: 0
    },
    {
      question: '2. Which of the following is the correct Korean expression?',
      options: ['외국인 관광객 (foreign tourists)', '한국인 여행자 (Korean travelers)', '국내 방문객 (domestic visitors)', '해외 거주자 (overseas residents)'],
      correctAnswer: 0
    }
  ];

  const renderClickableText = (text: string) => {
    const words = text.split(/(\s+)/);
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?;:]/g, '').trim();
      if (cleanWord.length > 1 && /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(cleanWord)) {
        return (
          <Text
            key={index}
            style={styles.clickableWord}
            onPress={() => handleWordPress(cleanWord)}
          >
            {word}
          </Text>
        );
      }
      return <Text key={index}>{word}</Text>;
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.mainTitle}>🇰🇷 Today's Hot Korean News</Text>
          <Text style={styles.subtitle}>Learn Korean with Today's Trending News</Text>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Intermediate Level</Text>
          </View>
        </View>

        {/* News Card */}
        <View style={styles.newsCard}>
          {/* News Meta */}
          <View style={styles.newsMeta}>
            <View style={styles.hotBadge}>
              <Text style={styles.hotBadgeText}>🔥 TODAY'S HOTTEST</Text>
            </View>
            <Text style={styles.source}>Source: {article.source}</Text>
          </View>

          {/* News Title */}
          <Text style={styles.newsTitle}>{article.title}</Text>

          {/* Korean Text Section */}
          <View style={styles.koreanTextSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>🇰🇷 Korean Original Text</Text>
            </View>
            <View style={styles.highlightSentence}>
              <Text style={styles.koreanText}>
                {renderClickableText(article.content)}
              </Text>
            </View>
          </View>

          {/* Translation Section */}
          <View style={styles.translationSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>🌍 English Translation</Text>
            </View>
            <TouchableOpacity 
              style={styles.translateButton}
              onPress={() => handleTranslate()}
            >
              <Text style={styles.translateButtonText}>Translate to English</Text>
            </TouchableOpacity>
            {translation ? (
              <Text style={styles.translationText}>{translation}</Text>
            ) : null}
          </View>

          {/* Cultural Note */}
          <View style={styles.culturalNote}>
            <Text style={styles.culturalTitle}>🎎 Cultural Context</Text>
            <Text style={styles.culturalText}>
              This news reflects the latest trends in Korea and contains practical expressions that are helpful for Korean language learning.
            </Text>
          </View>

          {/* Vocabulary Grid */}
          <View style={styles.vocabSection}>
            <Text style={styles.sectionTitle}>📚 Key Vocabulary</Text>
            <View style={styles.vocabGrid}>
              {mockVocabulary.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.vocabItem}
                  onPress={() => handleWordPress(item.korean)}
                >
                  <Text style={styles.vocabKorean}>{item.korean}</Text>
                  <Text style={styles.vocabRomanization}>{item.romanization}</Text>
                  <Text style={styles.vocabMeaning}>{item.meaning}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quiz Section */}
          <View style={styles.quizSection}>
            <Text style={styles.quizTitle}>🧠 Korean Comprehension Quiz</Text>
            {mockQuizQuestions.map((question, questionIndex) => (
              <View key={questionIndex} style={styles.quizQuestion}>
                <Text style={styles.questionText}>{question.question}</Text>
                <View style={styles.quizOptions}>
                  {question.options.map((option, optionIndex) => (
                    <TouchableOpacity
                      key={optionIndex}
                      style={[
                        styles.quizOption,
                        quizAnswers[questionIndex] === optionIndex && styles.selectedOption
                      ]}
                      onPress={() => handleQuizAnswer(questionIndex, optionIndex, question.correctAnswer)}
                    >
                      <Text style={[
                        styles.optionText,
                        quizAnswers[questionIndex] === optionIndex && styles.selectedOptionText
                      ]}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2196F3" />
                <Text style={styles.loadingText}>Analyzing word...</Text>
              </View>
            ) : wordExplanation ? (
              <>
                <Text style={styles.modalTitle}>Word Explanation</Text>
                <Text style={styles.wordText}>{selectedWord}</Text>
                
                <Text style={styles.modalSectionTitle}>Meaning</Text>
                <Text style={styles.meaning}>{wordExplanation.meaning}</Text>
                
                <Text style={styles.modalSectionTitle}>Pronunciation</Text>
                <Text style={styles.pronunciation}>{wordExplanation.pronunciation}</Text>
                
                {wordExplanation.examples && wordExplanation.examples.length > 0 && (
                  <>
                    <Text style={styles.modalSectionTitle}>Examples</Text>
                    {wordExplanation.examples.map((example, index) => (
                      <Text key={index} style={styles.example}>
                        • {example}
                      </Text>
                    ))}
                  </>
                )}
                
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4ecdc4',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    margin: 20,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  levelBadge: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  levelText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  newsCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    margin: 20,
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  newsMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#f7fafc',
  },
  hotBadge: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
  },
  hotBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  source: {
    fontSize: 14,
    color: '#666',
  },
  newsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 20,
    lineHeight: 28,
  },
  koreanTextSection: {
    backgroundColor: '#fff5f5',
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b6b',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginBottom: 20,
  },
  translationSection: {
    backgroundColor: '#f0fff4',
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4ecdc4',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginBottom: 20,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d3748',
  },
  highlightSentence: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fed7d7',
  },
  koreanText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4a5568',
  },
  clickableWord: {
    color: '#2196F3',
    textDecorationLine: 'underline',
  },
  translateButton: {
    backgroundColor: '#4ecdc4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  translateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  translationText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
  },
  culturalNote: {
    backgroundColor: '#ffecd2',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#fed7aa',
  },
  culturalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
  },
  culturalText: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 22,
  },
  vocabSection: {
    marginBottom: 30,
  },
  vocabGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  vocabItem: {
    backgroundColor: 'white',
    width: (width - 80) / 2,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  vocabKorean: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
  },
  vocabRomanization: {
    fontSize: 12,
    color: '#4ecdc4',
    fontStyle: 'italic',
    marginBottom: 3,
  },
  vocabMeaning: {
    fontSize: 13,
    color: '#4a5568',
  },
  quizSection: {
    backgroundColor: '#f7fafc',
    padding: 25,
    borderRadius: 15,
    marginTop: 30,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  quizTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 20,
  },
  quizQuestion: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#cbd5e0',
  },
  questionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
  },
  quizOptions: {
    marginTop: 15,
  },
  quizOption: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: '#4ecdc4',
    borderColor: '#4ecdc4',
  },
  optionText: {
    fontSize: 14,
    color: '#333',
  },
  selectedOptionText: {
    color: 'white',
    fontWeight: 'bold',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 16,
    padding: 24,
    maxHeight: '80%',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  wordText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  meaning: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  pronunciation: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  example: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 4,
  },
  closeButton: {
    backgroundColor: '#0095F6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ArticleScreen;