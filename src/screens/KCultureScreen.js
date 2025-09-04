import React from 'react';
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

const KCultureScreen = ({ navigation }) => {
  const { user, requireAuth } = useAuthStore();
  const { kCultureContent, getTrendingContent } = useKCultureStore();
  
  const trendingContent = getTrendingContent();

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
            {trendingContent.map((item, index) => (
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