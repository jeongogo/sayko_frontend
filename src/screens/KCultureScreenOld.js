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

const KCultureScreen = ({ navigation }) => {
  const { user, requireAuth } = useAuth();

  const kCultureContent = [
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
  ];

  const handleAddToFavorites = async (item) => {
    if (!requireAuth(() => {
      Alert.alert(
        'Login Required',
        'Please sign in to save K-culture content to your favorites.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => navigation.navigate('SignIn') },
        ]
      );
    })) return;

    try {
      await favoritesApi.addKCultureToFavorites(item);
      Alert.alert(
        '🌟 Added to Favorites!',
        `"${item.title}" has been saved to your favorites collection!`,
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      console.error('Add to favorites error:', error);
      let errorMessage = 'Failed to add to favorites. Please try again.';
      
      if (error.status === 409) {
        errorMessage = 'This K-culture content is already in your favorites.';
      } else if (error.code === 'NETWORK_ERROR') {
        errorMessage = 'Network error. Please check your connection.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return '#4ade80';
      case 'intermediate': return '#f59e0b';
      case 'advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getDifficultyText = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return '초급 (Beginner)';
      case 'intermediate': return '중급 (Intermediate)';
      case 'advanced': return '고급 (Advanced)';
      default: return '중급 (Intermediate)';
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

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>
            <Text style={styles.koreanFlag}>🇰🇷</Text> K-Culture Learning
          </Text>
          <Text style={styles.subtitle}>Discover Korean Culture & Learn Korean - K문화로 배우는 한국어</Text>
          <View style={styles.levelIndicator}>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Korean Wave (한류)</Text>
            </View>
          </View>
        </View>

        {/* Trending Section */}
        <View style={styles.trendingSection}>
          <Text style={styles.sectionTitle}>🔥 Trending K-Culture</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.trendingScroll}>
            {kCultureContent.filter(item => item.trending).map((item, index) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.trendingCard}
                onPress={() => navigation.navigate('KCultureDetail', { item })}
              >
                <Text style={styles.trendingIcon}>{getCategoryIcon(item.category)}</Text>
                <Text style={styles.trendingTitle}>{item.title}</Text>
                <Text style={styles.trendingCategory}>{item.category.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* All K-Culture Content */}
        <View style={styles.contentList}>
          <Text style={styles.sectionTitle}>🌟 All K-Culture Content</Text>
          {kCultureContent.map((item, index) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.contentCard}
              onPress={() => navigation.navigate('KCultureDetail', { item })}
            >
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => handleAddToFavorites(item)}
              >
                <Text style={styles.favoriteButtonText}>💝</Text>
              </TouchableOpacity>

              <View style={styles.contentHeader}>
                <Text style={styles.categoryIcon}>{getCategoryIcon(item.category)}</Text>
                <View style={styles.contentMeta}>
                  {item.trending && (
                    <View style={styles.trendingBadge}>
                      <Text style={styles.trendingBadgeText}>🔥 TRENDING</Text>
                    </View>
                  )}
                  <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
                    <Text style={styles.difficultyText}>{getDifficultyText(item.difficulty)}</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.contentTitle}>{item.title}</Text>
              <Text style={styles.contentSummary}>{item.summary}</Text>
              
              <View style={styles.keywordsContainer}>
                {item.keywords.slice(0, 3).map((keyword, keywordIndex) => (
                  <View key={keywordIndex} style={[styles.keywordBadge, { backgroundColor: `${getCategoryColor(item.category)}20` }]}>
                    <Text style={[styles.keywordText, { color: getCategoryColor(item.category) }]}>{keyword}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.learnMoreContainer}>
                <Text style={styles.learnMoreText}>Tap to explore K-Culture 🌟</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            🌟 <Text style={styles.boldText}>Discover K-Culture!</Text> - Experience the Korean Wave while learning the language!
          </Text>
          <Text style={styles.footerText}>
            From K-Pop to K-Food - explore all aspects of modern Korean culture! 🇰🇷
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
    backgroundColor: '#ec4899',
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // Section Title
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 16,
    paddingHorizontal: 16,
  },

  // Trending Section
  trendingSection: {
    marginBottom: 24,
  },
  trendingScroll: {
    paddingLeft: 16,
  },
  trendingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 140,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#ec4899',
  },
  trendingIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  trendingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 4,
  },
  trendingCategory: {
    fontSize: 10,
    color: '#ec4899',
    fontWeight: '700',
  },

  // Content List
  contentList: {
    paddingHorizontal: 0,
  },
  contentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    marginHorizontal: 16,
    padding: 20,
    position: 'relative',
    borderLeftWidth: 4,
    borderLeftColor: '#ec4899',
  },
  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  favoriteButtonText: {
    fontSize: 16,
  },
  contentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  categoryIcon: {
    fontSize: 28,
  },
  contentMeta: {
    alignItems: 'flex-end',
  },
  trendingBadge: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginBottom: 4,
  },
  trendingBadgeText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: 'bold',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 8,
    lineHeight: 24,
  },
  contentSummary: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 20,
    marginBottom: 12,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  keywordBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 4,
  },
  keywordText: {
    fontSize: 12,
    fontWeight: '500',
  },
  learnMoreContainer: {
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  learnMoreText: {
    fontSize: 12,
    color: '#4299e1',
    fontWeight: '600',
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
  boldText: {
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 30,
  },
});

export default KCultureScreen;