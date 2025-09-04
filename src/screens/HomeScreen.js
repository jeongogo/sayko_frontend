import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import useNewsStore from '../stores/newsStore';
import useAuthStore from '../stores/authStore';
import { favoritesApi } from '../services/favoritesApi';

const HomeScreen = ({ navigation }) => {
  const { user, requireAuth } = useAuthStore();
  const {
    article,
    loading,
    translation,
    quizAnswers,
    vocabulary,
    quizQuestions,
    loadingVocabulary,
    loadingQuiz,
    fetchTodayNews,
    translateText,
    updateQuizAnswer
  } = useNewsStore();

  useEffect(() => {
    fetchTodayNews();
  }, [fetchTodayNews]);

  const handleTranslate = async () => {
    if (!translation && article) {
      await translateText(article.content);
    }
  };

  const handleQuizAnswer = (questionIndex, answerIndex, correctAnswer) => {
    updateQuizAnswer(questionIndex, answerIndex);
    
    if (answerIndex === correctAnswer) {
      setTimeout(() => {
        Alert.alert('🎉 정답입니다! (Correct!) Well done!');
      }, 300);
    } else {
      setTimeout(() => {
        Alert.alert('❌ 틀렸습니다. (Wrong!) Try again and read the text carefully!');
      }, 300);
    }
  };

  const handleAddToFavorites = async (item) => {
    if (!requireAuth(() => {
      Alert.alert(
        'Login Required',
        'Please sign in to save items to your favorites.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => navigation.navigate('SignIn') },
        ]
      );
    })) return;

    try {
      await favoritesApi.addVocabularyToFavorites(item);
      Alert.alert(
        '💝 Added to Favorites!',
        `"${item.korean}" has been saved to your favorites collection!`,
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      console.error('Add to favorites error:', error);
      let errorMessage = 'Failed to add to favorites. Please try again.';
      
      if (error.status === 409) {
        errorMessage = 'This item is already in your favorites.';
      } else if (error.code === 'NETWORK_ERROR') {
        errorMessage = 'Network error. Please check your connection.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    }
  };

  const handleAddSentenceToFavorites = async (korean, translation) => {
    if (!requireAuth(() => {
      Alert.alert(
        'Login Required',
        'Please sign in to save sentences to your favorites.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => navigation.navigate('SignIn') },
        ]
      );
    })) return;

    try {
      await favoritesApi.addSentenceToFavorites({ korean, translation });
      Alert.alert(
        '💝 Added to Favorites!',
        'This sentence has been saved to your favorites collection!',
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      console.error('Add sentence to favorites error:', error);
      let errorMessage = 'Failed to add sentence to favorites. Please try again.';
      
      if (error.status === 409) {
        errorMessage = 'This sentence is already in your favorites.';
      } else if (error.code === 'NETWORK_ERROR') {
        errorMessage = 'Network error. Please check your connection.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    }
  };

  const playKorean = (text) => {
    console.log('Play Korean audio:', text);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4299e1" />
          <Text style={styles.loadingText}>Loading today's Korean news...</Text>
        </View>
      </View>
    );
  }

  if (!article) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.errorText}>No news available today</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => fetchTodayNews()}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>
            <Text style={styles.koreanFlag}>🇰🇷</Text> Today's Hot Korean News
          </Text>
          <Text style={styles.subtitle}>Learn Korean with Today's Trending News - August 30, 2025</Text>
          <View style={styles.levelIndicator}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Intermediate Level (중급)</Text>
            </View>
          </View>
        </View>

        {/* News Card */}
        <View style={styles.newsCard}>
          <View style={styles.newsMetaContainer}>
            <View style={styles.hotBadge}>
              <Text style={styles.hotBadgeText}>🔥 TODAY'S HOTTEST</Text>
            </View>
            <Text style={styles.sourceText}>Source: {article.source}</Text>
          </View>
          
          <Text style={styles.newsTitle}>{article.title}</Text>
        </View>

        {/* Korean Reading Section */}
        <View style={styles.koreanSection}>
          <Text style={styles.sectionTitle}>🇰🇷 한국어 원문 (Korean Original Text)</Text>
          
          <View style={styles.highlightSentence}>
            <TouchableOpacity
              style={styles.favoriteButtonSentence}
              onPress={() => handleAddSentenceToFavorites(
                article.content,
                'Translation will be available soon'
              )}
            >
              <Text style={styles.favoriteButtonText}>💝</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.sentenceContent}
              onPress={() => playKorean(article.content)}
            >
              <Text style={styles.koreanText}>
                {article.content}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.listenButton}
              onPress={() => playKorean(article.content)}
            >
              <Text style={styles.listenButtonText}>🔊 Listen</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Translation Section */}
        <View style={styles.translationSection}>
          <Text style={styles.sectionTitle}>🌍 English Translation</Text>
          <TouchableOpacity 
            style={styles.translationCard}
            onPress={handleTranslate}
          >
            {translation ? (
              <Text style={styles.translationText}>{translation}</Text>
            ) : (
              <Text style={[styles.translationText, { textAlign: 'center', color: '#4299e1' }]}>
                Tap here to see translation
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Cultural Context Section */}
        <View style={styles.culturalSection}>
          <Text style={styles.sectionTitle}>🎎 Cultural Context (문화적 배경)</Text>
          
          <View style={styles.culturalItem}>
            <Text style={styles.culturalTerm}>'올다무 (OlDaMu)'</Text>
            <Text style={styles.culturalText}>
              : A popular Korean slang combining the first syllables of <Text style={styles.boldText}>올리브영 (Olive Young)</Text>, <Text style={styles.boldText}>다이소 (Daiso)</Text>, and <Text style={styles.boldText}>무신사 (Musinsa)</Text> - three major retail chains that foreign tourists love!
            </Text>
          </View>
          
          <View style={styles.culturalItem}>
            <Text style={styles.culturalTerm}>로드숍 (Roadshop)</Text>
            <Text style={styles.culturalText}>
              : Street-side retail stores, as opposed to large department stores or duty-free shops. These are more accessible and offer authentic Korean products.
            </Text>
          </View>
        </View>

        {/* Grammar Section */}
        <View style={styles.grammarSection}>
          <Text style={styles.sectionTitle}>📚 Grammar & Expression Analysis</Text>
          
          <View style={styles.grammarItem}>
            <Text style={styles.grammarTerm}>A이/가 B을/를 경신했다</Text>
            <Text style={styles.meaningText}>
              <Text style={styles.boldText}>Meaning:</Text> A has broken/exceeded B (record)
            </Text>
            <Text style={styles.exampleText}>
              <Text style={styles.boldText}>Example:</Text> 그 선수가 세계 기록을 경신했다. (The athlete broke the world record.)
            </Text>
          </View>
          
          <View style={styles.grammarItem}>
            <Text style={styles.grammarTerm}>A 대신 B을/를 택하다</Text>
            <Text style={styles.meaningText}>
              <Text style={styles.boldText}>Meaning:</Text> To choose B instead of A
            </Text>
            <Text style={styles.exampleText}>
              <Text style={styles.boldText}>Example:</Text> 버스 대신 지하철을 택했다. (I chose the subway instead of the bus.)
            </Text>
          </View>
          
          <View style={styles.grammarItem}>
            <Text style={styles.grammarTerm}>A(으)로 부상하다</Text>
            <Text style={styles.meaningText}>
              <Text style={styles.boldText}>Meaning:</Text> To emerge/rise as A
            </Text>
            <Text style={styles.exampleText}>
              <Text style={styles.boldText}>Example:</Text> 새로운 스타로 부상했다. (Emerged as a new star.)
            </Text>
          </View>
        </View>

        {/* Vocabulary Grid */}
        <View style={styles.vocabGrid}>
          {loadingVocabulary ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#4299e1" />
              <Text style={styles.loadingText}>Loading vocabulary...</Text>
            </View>
          ) : vocabulary.length > 0 ? (
            vocabulary.map((item, index) => (
            <View key={index} style={styles.vocabItem}>
              <TouchableOpacity
                style={styles.favoriteButtonVocab}
                onPress={() => handleAddToFavorites(item)}
              >
                <Text style={styles.favoriteButtonText}>💝</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.vocabContent}
                onPress={() => playKorean(item.korean)}
              >
                <Text style={styles.vocabKorean}>{item.korean}</Text>
                <Text style={styles.vocabRomanization}>{item.romanization}</Text>
                <Text style={styles.vocabMeaning}>{item.meaning}</Text>
              </TouchableOpacity>
            </View>
          ))
          ) : (
            <Text style={styles.noDataText}>No vocabulary available</Text>
          )}
        </View>

        {/* Quiz Section */}
        <View style={styles.quizSection}>
          <Text style={styles.quizTitle}>🧠 Korean Comprehension Quiz</Text>
          
          {loadingQuiz ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#4299e1" />
              <Text style={styles.loadingText}>Generating quiz...</Text>
            </View>
          ) : quizQuestions.length > 0 ? (
            quizQuestions.map((question, questionIndex) => (
            <View key={questionIndex} style={styles.quizQuestion}>
              <Text style={styles.questionText}>{questionIndex + 1}. {question.question}</Text>
              <View style={styles.optionsContainer}>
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
          ))
          ) : (
            <Text style={styles.noDataText}>No quiz questions available</Text>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            💡 <Text style={styles.boldText}>Learn Korean with Real News!</Text> - Stay updated with Korea's trending topics while improving your language skills!
          </Text>
          <Text style={styles.footerText}>
            Grammar, vocabulary, culture, and pronunciation - all in one place! 🇰🇷
          </Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#4299e1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  
  // Header
  header: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 8,
  },
  koreanFlag: {
    fontSize: 30,
  },
  subtitle: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 16,
  },
  levelIndicator: {
    alignItems: 'center',
  },
  levelBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#4ecdc4',
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  
  // News Card
  newsCard: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 16,
    padding: 20,
  },
  newsMetaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#f7fafc',
  },
  hotBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
    backgroundColor: '#ff6b6b',
  },
  hotBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sourceText: {
    color: '#666666',
    fontSize: 14,
  },
  newsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    lineHeight: 28,
  },
  
  // Korean Reading Section
  koreanSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b35',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 12,
  },
  highlightSentence: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#fed7d7',
    flexDirection: 'column',
    position: 'relative',
  },
  sentenceContent: {
    flex: 1,
  },
  koreanText: {
    fontSize: 17,
    lineHeight: 26,
    color: '#4a5568',
    fontWeight: '500',
    marginBottom: 10,
  },
  listenButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  listenButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  
  // Translation Section
  translationSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4299e1',
  },
  translationCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  sentenceLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
    marginTop: 5,
  },
  translationText: {
    fontSize: 16,
    color: '#2C3E50',
    lineHeight: 24,
    fontWeight: '500',
    marginBottom: 10,
  },
  
  // Cultural Section
  culturalSection: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#ffecd2',
  },
  culturalItem: {
    marginBottom: 15,
  },
  culturalTerm: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
  },
  culturalText: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
  },
  boldText: {
    fontWeight: 'bold',
  },
  
  // Grammar Section
  grammarSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  grammarItem: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c3dafe',
  },
  grammarTerm: {
    fontWeight: 'bold',
    color: '#667eea',
    backgroundColor: '#e6edff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 14,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  meaningText: {
    fontSize: 15,
    color: '#4a5568',
    marginBottom: 5,
    lineHeight: 20,
  },
  exampleText: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 20,
  },
  
  // Vocabulary Grid
  vocabGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    margin: 16,
  },
  vocabItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 0,
    marginBottom: 12,
    width: '48%',
    position: 'relative',
  },
  vocabContent: {
    padding: 15,
  },
  vocabKorean: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
  },
  vocabRomanization: {
    fontSize: 14,
    color: '#4ecdc4',
    fontStyle: 'italic',
    marginBottom: 3,
  },
  vocabMeaning: {
    fontSize: 15,
    color: '#4a5568',
  },
  
  // Quiz Section
  quizSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 16,
  },
  quizQuestion: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#cbd5e0',
  },
  questionText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
    lineHeight: 24,
  },
  optionsContainer: {
    marginTop: 15,
  },
  quizOption: {
    backgroundColor: '#f8fafc',
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
  },
  selectedOption: {
    backgroundColor: '#4ecdc4',
    borderColor: '#4ecdc4',
  },
  optionText: {
    fontSize: 15,
    color: '#2d3748',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  noDataText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    padding: 20,
    fontStyle: 'italic',
  },
  
  // Footer
  footer: {
    backgroundColor: '#ffffff',
    margin: 16,
    marginTop: 24,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  footerText: {
    color: '#718096',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 8,
  },
  bottomSpacing: {
    height: 30,
  },
  
  // Favorite Button Styles
  favoriteButtonSentence: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  favoriteButtonVocab: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  favoriteButtonText: {
    fontSize: 16,
  },
});

export default HomeScreen;