import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const VocabularyCards = ({ 
  vocabulary, 
  onCardPress,
  onFavoritePress
}) => {
  return (
    <View style={styles.learningSection}>
      <View style={styles.vocabGrid}>
        {vocabulary.map((item, index) => (
          <View key={index} style={styles.vocabItem}>
            {onFavoritePress && (
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => onFavoritePress(item)}
              >
                <Text style={styles.favoriteButtonText}>💝</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity 
              style={styles.vocabContent}
              onPress={() => onCardPress(item.korean)}
            >
              <Text style={styles.vocabKorean}>{item.korean}</Text>
              <Text style={styles.vocabRomanization}>{item.romanization}</Text>
              <Text style={styles.vocabMeaning}>{item.meaning}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  learningSection: {
    margin: 20,
  },
  vocabGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vocabItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 15,
    width: '48%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    position: 'relative',
  },
  vocabContent: {
    padding: 15,
  },
  favoriteButton: {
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
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  favoriteButtonText: {
    fontSize: 16,
  },
  completedVocabCard: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4ecdc4',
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
});

export default VocabularyCards;