import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

const TranslationChallenge = ({ 
  onTranslate, 
  translation 
}) => {
  return (
    <View style={styles.learningSection}>
      <View style={styles.translationContainer}>
        <Text style={styles.sectionTitle}>🌍 English Translation</Text>
        <TouchableOpacity 
          style={styles.challengeButton}
          onPress={onTranslate}
        >
          <Text style={styles.challengeButtonText}>Get Translation</Text>
          <Text style={styles.challengeButtonIcon}>✨</Text>
        </TouchableOpacity>
        {translation ? (
          <View style={styles.resultCard}>
            <Text style={styles.sentenceLabel}>Sentence 1:</Text>
            <Text style={styles.translationText}>"The amount spent by foreign tourists using domestic cards in Korea has reached an all-time high."</Text>
            <Text style={styles.sentenceLabel}>Sentence 2:</Text>
            <Text style={styles.translationText}>"As foreign visitors to Korea chose roadside shop shopping instead of duty-free stores, 'OlDaMu' stores like Olive Young, Daiso, and Musinsa have emerged as the center of foreign consumption."</Text>
          </View>
        ) : (
          <View style={styles.resultCard}>
            <Text style={styles.sentenceLabel}>Sentence 1:</Text>
            <Text style={styles.translationText}>"The amount spent by foreign tourists using domestic cards in Korea has reached an all-time high."</Text>
            <Text style={styles.sentenceLabel}>Sentence 2:</Text>
            <Text style={styles.translationText}>"As foreign visitors to Korea chose roadside shop shopping instead of duty-free stores, 'OlDaMu' stores like Olive Young, Daiso, and Musinsa have emerged as the center of foreign consumption."</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  learningSection: {
    margin: 20,
  },
  translationContainer: {
    backgroundColor: '#f0fff4',
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4ecdc4',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
  },
  challengeButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  challengeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  challengeButtonIcon: {
    fontSize: 18,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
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
    marginBottom: 10,
  },
  sentenceLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
    marginTop: 5,
  },
});

export default TranslationChallenge;