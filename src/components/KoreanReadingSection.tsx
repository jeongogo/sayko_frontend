import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NewsArticle } from '../types';

interface KoreanReadingSectionProps {
  article: NewsArticle;
  onWordPress: (word: string) => void;
}

const KoreanReadingSection: React.FC<KoreanReadingSectionProps> = ({ article, onWordPress }) => {
  const renderClickableText = (text: string) => {
    const words = text.split(/(\s+)/);
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?;:]/g, '').trim();
      if (cleanWord.length > 1 && /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(cleanWord)) {
        return (
          <Text
            key={index}
            style={styles.clickableWord}
            onPress={() => onWordPress(cleanWord)}
          >
            {word}
          </Text>
        );
      }
      return <Text key={index}>{word}</Text>;
    });
  };

  return (
    <View style={styles.learningSection}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Text style={styles.sectionIcon}>🇰🇷</Text>
        </View>
        <View>
          <Text style={styles.sectionTitle}>Korean Reading</Text>
          <Text style={styles.sectionSubtitle}>Tap words to learn!</Text>
        </View>
        <View style={styles.completionBadge}>
          <Text style={styles.completionText}>✓</Text>
        </View>
      </View>
      <View style={styles.contentCard}>
        <Text style={styles.koreanText}>
          {renderClickableText(article.content)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  learningSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionIcon: {
    fontSize: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  completionBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#27AE60',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  completionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contentCard: {
    backgroundColor: '#F8FBFF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8F4FD',
  },
  koreanText: {
    fontSize: 17,
    lineHeight: 26,
    color: '#2C3E50',
    fontWeight: '500',
  },
  clickableWord: {
    color: '#4A90E2',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 2,
    borderRadius: 4,
  },
});

export default KoreanReadingSection;