import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { favoritesApi } from '../services/favoritesApi';

const FavoritesScreen = ({ navigation }) => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('vocabulary');
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const loadFavorites = async () => {
    if (!isAuthenticated) return;
    
    try {
      setLoading(true);
      const favoritesData = await favoritesApi.getFavorites();
      setFavorites(favoritesData);
    } catch (error) {
      console.error('Load favorites error:', error);
      if (error.status === 401) {
        // User not authenticated, handled by auth context
        return;
      }
      
      Alert.alert(
        'Error Loading Favorites', 
        error.code === 'NETWORK_ERROR' 
          ? 'Network error. Please check your connection.' 
          : 'Failed to load your favorites. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const removeFavorite = (id, type) => {
    const itemName = type === 'vocabulary' ? 'word' : 'sentence';
    Alert.alert(
      'Remove from Favorites',
      `Are you sure you want to remove this ${itemName} from your favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await favoritesApi.removeFavorite(id);
              setFavorites(prev => prev.filter(item => item.id !== id));
              Alert.alert('Success', `${itemName.charAt(0).toUpperCase() + itemName.slice(1)} removed from favorites!`);
            } catch (error) {
              console.error('Remove favorite error:', error);
              Alert.alert(
                'Error', 
                error.code === 'NETWORK_ERROR' 
                  ? 'Network error. Please check your connection.' 
                  : 'Failed to remove from favorites. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  const playKorean = (text) => {
    console.log('Play Korean audio:', text);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getVocabularyFavorites = () => {
    return favorites.filter(fav => fav.type === 'vocabulary');
  };

  const getSentenceFavorites = () => {
    return favorites.filter(fav => fav.type === 'sentence');
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.unauthenticatedContainer}>
          <Text style={styles.unauthenticatedIcon}>🔒</Text>
          <Text style={styles.unauthenticatedTitle}>Sign In Required</Text>
          <Text style={styles.unauthenticatedText}>
            Please sign in to view and manage your favorite words and sentences.
          </Text>
          <TouchableOpacity 
            style={styles.signInButton}
            onPress={() => navigation.navigate('SignIn')}
          >
            <Text style={styles.signInButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4ecdc4" />
          <Text style={styles.loadingText}>Loading your favorites...</Text>
        </View>
      </View>
    );
  }

  const renderVocabularyTab = () => {
    const vocabularyFavorites = getVocabularyFavorites();
    
    return (
      <View>
        {vocabularyFavorites.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📚</Text>
            <Text style={styles.emptyStateTitle}>No Favorite Words Yet</Text>
            <Text style={styles.emptyStateText}>
              Start adding words to your favorites from the daily news to build your personal vocabulary collection!
            </Text>
          </View>
        ) : (
          <View style={styles.vocabGrid}>
            {vocabularyFavorites.map((item) => {
              const vocab = item.data;
              return (
                <View key={item.id} style={styles.vocabCard}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeFavorite(item.id, 'vocabulary')}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.vocabContent}
                    onPress={() => playKorean(vocab.korean)}
                  >
                    <Text style={styles.vocabKorean}>{vocab.korean}</Text>
                    <Text style={styles.vocabRomanization}>{vocab.romanization}</Text>
                    <Text style={styles.vocabMeaning}>{vocab.meaning}</Text>
                  </TouchableOpacity>
                  
                  <View style={styles.vocabFooter}>
                    <Text style={styles.dateText}>Added {formatDate(item.createdAt)}</Text>
                    <TouchableOpacity
                      style={styles.playButton}
                      onPress={() => playKorean(vocab.korean)}
                    >
                      <Text style={styles.playButtonText}>🔊</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
    );
  };

  const renderSentencesTab = () => {
    const sentenceFavorites = getSentenceFavorites();
    
    return (
      <View>
        {sentenceFavorites.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>💬</Text>
            <Text style={styles.emptyStateTitle}>No Favorite Sentences Yet</Text>
            <Text style={styles.emptyStateText}>
              Save interesting sentences from news articles to practice reading and pronunciation!
            </Text>
          </View>
        ) : (
          <View style={styles.sentencesList}>
            {sentenceFavorites.map((item) => {
              const sentence = item.data;
              return (
                <View key={item.id} style={styles.sentenceCard}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeFavorite(item.id, 'sentence')}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.sentenceContent}
                    onPress={() => playKorean(sentence.korean)}
                  >
                    <Text style={styles.sentenceKorean}>{sentence.korean}</Text>
                    <Text style={styles.sentenceTranslation}>{sentence.translation}</Text>
                  </TouchableOpacity>
                  
                  <View style={styles.sentenceFooter}>
                    <View style={styles.sentenceActions}>
                      <Text style={styles.dateText}>Added {formatDate(item.createdAt)}</Text>
                      <TouchableOpacity
                        style={styles.playButton}
                        onPress={() => playKorean(sentence.korean)}
                      >
                        <Text style={styles.playButtonText}>🔊</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
    );
  };

  const vocabularyCount = getVocabularyFavorites().length;
  const sentenceCount = getSentenceFavorites().length;

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            <Text style={styles.heartIcon}>💝</Text> My Favorites
          </Text>
          <Text style={styles.subtitle}>Your personal Korean vocabulary collection</Text>
          
          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{vocabularyCount}</Text>
              <Text style={styles.statLabel}>Words</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{sentenceCount}</Text>
              <Text style={styles.statLabel}>Sentences</Text>
            </View>
          </View>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'vocabulary' && styles.activeTab]}
            onPress={() => setActiveTab('vocabulary')}
          >
            <Text style={[styles.tabText, activeTab === 'vocabulary' && styles.activeTabText]}>
              📚 Vocabulary ({vocabularyCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'sentences' && styles.activeTab]}
            onPress={() => setActiveTab('sentences')}
          >
            <Text style={[styles.tabText, activeTab === 'sentences' && styles.activeTabText]}>
              💬 Sentences ({sentenceCount})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {activeTab === 'vocabulary' ? renderVocabularyTab() : renderSentencesTab()}
        </View>

        {/* Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Tips for Using Favorites</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Review your favorites daily to improve retention</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Practice pronunciation by tapping the 🔊 button</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Create flashcards with your saved vocabulary</Text>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  
  // Authentication Required State
  unauthenticatedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  unauthenticatedIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  unauthenticatedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 10,
    textAlign: 'center',
  },
  unauthenticatedText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  signInButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // Loading State
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#666666',
    marginTop: 15,
    textAlign: 'center',
  },
  
  // Header
  header: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 10,
  },
  heartIcon: {
    fontSize: 30,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    fontWeight: '400',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4ecdc4',
  },
  statLabel: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#e2e8f0',
  },
  
  // Tabs
  tabContainer: {
    flexDirection: 'row',
    margin: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 5,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#4ecdc4',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666666',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  
  // Content
  content: {
    marginHorizontal: 20,
  },
  
  // Empty State
  emptyState: {
    backgroundColor: '#FFFFFF',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
  },
  emptyStateIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  },
  
  // Vocabulary Cards
  vocabGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vocabCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    width: '48%',
    position: 'relative',
  },
  vocabContent: {
    flex: 1,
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
    marginBottom: 8,
  },
  vocabMeaning: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 18,
    marginBottom: 10,
  },
  vocabFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f7fafc',
  },
  
  // Sentence Cards
  sentencesList: {
    gap: 15,
  },
  sentenceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    position: 'relative',
  },
  sentenceContent: {
    marginBottom: 15,
  },
  sentenceKorean: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2d3748',
    lineHeight: 24,
    marginBottom: 10,
  },
  sentenceTranslation: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  sentenceFooter: {
    borderTopWidth: 1,
    borderTopColor: '#f7fafc',
    paddingTop: 15,
  },
  sentenceSource: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sourceLabel: {
    fontSize: 13,
    color: '#666666',
    fontWeight: '600',
  },
  sourceText: {
    fontSize: 13,
    color: '#4ecdc4',
    fontWeight: '500',
  },
  sentenceActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  // Common Elements
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff6b6b',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 12,
    color: '#999999',
    fontWeight: '500',
  },
  playButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  playButtonText: {
    fontSize: 14,
  },
  
  // Tips Section
  tipsSection: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 40,
    padding: 25,
    borderRadius: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
    textAlign: 'center',
  },
  tipItem: {
    marginBottom: 8,
  },
  tipText: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 20,
  },
  
  bottomSpacing: {
    height: 30,
  },
});

export default FavoritesScreen;