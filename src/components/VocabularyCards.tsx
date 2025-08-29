import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

interface VocabularyItem {
  korean: string;
  romanization: string;
  meaning: string;
}

interface VocabularyCardsProps {
  vocabulary: VocabularyItem[];
  completedSections: { [key: string]: boolean };
  onCardPress: (word: string) => void;
}

const VocabularyCards: React.FC<VocabularyCardsProps> = ({ 
  vocabulary, 
  completedSections, 
  onCardPress 
}) => {
  return (
    <View style={styles.learningSection}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Text style={styles.sectionIcon}>📚</Text>
        </View>
        <View>
          <Text style={styles.sectionTitle}>Vocabulary Cards</Text>
          <Text style={styles.sectionSubtitle}>Collect new words</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{vocabulary.length}</Text>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.vocabScroll}>
        {vocabulary.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={[
              styles.vocabGameCard,
              completedSections[`vocab_${item.korean}`] && styles.completedVocabCard
            ]}
            onPress={() => onCardPress(item.korean)}
          >
            <View style={styles.vocabCardTop}>
              <Text style={styles.vocabKorean}>{item.korean}</Text>
              <Text style={styles.vocabStar}>
                {completedSections[`vocab_${item.korean}`] ? '✅' : '⭐'}
              </Text>
            </View>
            <Text style={styles.vocabRomanization}>{item.romanization}</Text>
            <Text style={styles.vocabMeaning}>{item.meaning}</Text>
            <View style={styles.vocabCardFooter}>
              <Text style={styles.vocabPoints}>+10</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  countBadge: {
    backgroundColor: '#E74C3C',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  vocabScroll: {
    marginLeft: -4,
  },
  vocabGameCard: {
    backgroundColor: '#FFFFFF',
    width: 140,
    padding: 16,
    marginHorizontal: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E8F4FD',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  completedVocabCard: {
    backgroundColor: '#E8F5E8',
    borderColor: '#27AE60',
    shadowColor: '#27AE60',
  },
  vocabCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  vocabStar: {
    fontSize: 16,
  },
  vocabCardFooter: {
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F8FF',
  },
  vocabPoints: {
    color: '#27AE60',
    fontSize: 12,
    fontWeight: 'bold',
  },
  vocabKorean: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
  },
  vocabRomanization: {
    fontSize: 13,
    color: '#4A90E2',
    textAlign: 'center',
    marginBottom: 6,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  vocabMeaning: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 16,
    fontWeight: '500',
  },
});

export default VocabularyCards;