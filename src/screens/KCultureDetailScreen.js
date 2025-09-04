import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import useKCultureStore from '../stores/kCultureStore';
import useAuthStore from '../stores/authStore';
import { favoritesApi } from '../services/favoritesApi';

const KCultureDetailScreen = ({ route, navigation }) => {
  const { item } = route.params;
  const { user, requireAuth } = useAuthStore();
  const { 
    getTranslation, 
    getQuizQuestions, 
    getVocabulary, 
    quizAnswers, 
    updateQuizAnswer 
  } = useKCultureStore();
  
  const [translation, setTranslation] = useState('');

  const handleTranslate = () => {
    if (!translation) {
      const translatedText = getTranslation(item.content);
      setTranslation(translatedText);
    }
  };

  const handleQuizAnswer = (questionIndex, answerIndex, correctAnswer) => {
    updateQuizAnswer(questionIndex, answerIndex);
    
    if (answerIndex === correctAnswer) {
      setTimeout(() => {
        Alert.alert('🎉 정답입니다! (Correct!)', 'Well done! You understand K-Culture!');
      }, 300);
    } else {
      setTimeout(() => {
        Alert.alert('❌ 틀렸습니다. (Wrong!)', 'Try again! Read the content carefully!');
      }, 300);
    }
  };

  const handleAddToFavorites = async (vocabulary) => {
    if (!requireAuth(() => {
      Alert.alert(
        'Login Required',
        'Please sign in to save vocabulary to your favorites.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => navigation.navigate('SignIn') },
        ]
      );
    })) return;

    try {
      await favoritesApi.addVocabularyToFavorites(vocabulary);
      Alert.alert(
        '💝 Added to Favorites!',
        `"${vocabulary.korean}" has been saved to your favorites!`,
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      console.error('Add to favorites error:', error);
      Alert.alert('Error', 'Failed to add to favorites. Please try again.');
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'music': return '🎵';
      case 'drama': return '🎬';
      case 'beauty': return '💄';
      case 'food': return '🍜';
      case 'fashion': return '👗';
      case 'gaming': return '🎮';
      default: return '🌟';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'music': return '#ec4899';
      case 'drama': return '#8b5cf6';
      case 'beauty': return '#f59e0b';
      case 'food': return '#ef4444';
      case 'fashion': return '#06b6d4';
      case 'gaming': return '#10b981';
      default: return '#6b7280';
    }
  };

  const playKorean = (text) => {
    console.log('Play Korean audio:', text);
  };

  const quizQuestions = getQuizQuestions(item.id);
  const vocabulary = getVocabulary(item.id);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { borderLeftColor: getCategoryColor(item.category) }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.categoryIcon}>{getCategoryIcon(item.category)}</Text>
            <Text style={styles.categoryName}>{item.category.toUpperCase()}</Text>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemSummary}>{item.summary}</Text>
          </View>
        </View>

        {/* Korean Content */}
        <View style={styles.koreanSection}>
          <Text style={styles.sectionTitle}>🇰🇷 한국어 원문 (Korean Content)</Text>
          
          <View style={styles.highlightContent}>
            <TouchableOpacity 
              style={styles.contentTextContainer}
              onPress={() => playKorean(item.content)}
            >
              <Text style={styles.koreanText}>{item.content}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.listenButton}
              onPress={() => playKorean(item.content)}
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

        {/* Keywords Section */}
        <View style={styles.keywordsSection}>
          <Text style={styles.sectionTitle}>🏷️ Key Keywords</Text>
          <View style={styles.keywordsGrid}>
            {item.keywords.map((keyword, index) => (
              <View key={index} style={[styles.keywordCard, { backgroundColor: `${getCategoryColor(item.category)}20` }]}>
                <Text style={[styles.keywordText, { color: getCategoryColor(item.category) }]}>{keyword}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Vocabulary Section */}
        {vocabulary.length > 0 && (
          <View style={styles.vocabSection}>
            <Text style={styles.sectionTitle}>📚 Essential Vocabulary</Text>
            <View style={styles.vocabGrid}>
              {vocabulary.map((item, index) => (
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
              ))}
            </View>
          </View>
        )}

        {/* Quiz Section */}
        {quizQuestions.length > 0 && (
          <View style={styles.quizSection}>
            <Text style={styles.quizTitle}>🧠 K-Culture Quiz</Text>
            
            {quizQuestions.map((question, questionIndex) => (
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
            ))}
          </View>
        )}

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
  scrollView: {
    flex: 1,
  },
  
  // Header
  header: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 1,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4299e1',
    fontWeight: '600',
  },
  headerContent: {
    alignItems: 'center',
    marginTop: 20,
  },
  categoryIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    color: '#718096',
    fontWeight: '600',
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 8,
  },
  itemSummary: {
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    lineHeight: 22,
  },
  
  // Section Title
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 12,
  },

  // Korean Content Section
  koreanSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b35',
  },
  highlightContent: {
    backgroundColor: '#fff5f5',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fed7d7',
  },
  contentTextContainer: {
    marginBottom: 10,
  },
  koreanText: {
    fontSize: 17,
    lineHeight: 26,
    color: '#4a5568',
    fontWeight: '500',
  },
  listenButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#ec4899',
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
    backgroundColor: '#f0f9ff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  translationText: {
    fontSize: 16,
    color: '#2C3E50',
    lineHeight: 24,
    fontWeight: '500',
  },

  // Keywords Section
  keywordsSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  keywordsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  keywordCard: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  keywordText: {
    fontSize: 14,
    fontWeight: '600',
  },

  // Vocabulary Section
  vocabSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  vocabGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vocabItem: {
    backgroundColor: '#faf5ff',
    borderRadius: 12,
    marginBottom: 12,
    width: '48%',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#e9d5ff',
  },
  vocabContent: {
    padding: 15,
  },
  vocabKorean: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 4,
  },
  vocabRomanization: {
    fontSize: 12,
    color: '#8b5cf6',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  vocabMeaning: {
    fontSize: 13,
    color: '#4a5568',
    lineHeight: 18,
  },
  favoriteButtonVocab: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  favoriteButtonText: {
    fontSize: 14,
  },

  // Quiz Section
  quizSection: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 16,
  },
  quizQuestion: {
    backgroundColor: '#f0fdf4',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 12,
    lineHeight: 22,
  },
  optionsContainer: {
    marginTop: 10,
  },
  quizOption: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#d1fae5',
    borderRadius: 8,
  },
  selectedOption: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  optionText: {
    fontSize: 14,
    color: '#2d3748',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  bottomSpacing: {
    height: 30,
  },
});

export default KCultureDetailScreen;