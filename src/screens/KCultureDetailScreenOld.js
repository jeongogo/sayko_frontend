import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { favoritesApi } from '../services/favoritesApi';

const KCultureDetailScreen = ({ route, navigation }) => {
  const { item } = route.params;
  const { user, requireAuth } = useAuth();
  const [translation, setTranslation] = useState('');
  const [quizAnswers, setQuizAnswers] = useState({});

  const handleTranslate = () => {
    if (!translation) {
      setTranslation(getTranslation(item.content));
    }
  };

  const getTranslation = (content) => {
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
  };

  const getQuizQuestions = (item) => {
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
    
    return quizData[item.id] || [];
  };

  const handleQuizAnswer = (questionIndex, answerIndex, correctAnswer) => {
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }));
    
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

  const getVocabulary = (item) => {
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
    
    return vocabData[item.id] || [];
  };

  const playKorean = (text) => {
    console.log('Play Korean audio:', text);
  };

  const quizQuestions = getQuizQuestions(item);
  const vocabulary = getVocabulary(item);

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