import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

interface TranslationChallengeProps {
  onTranslate: () => void;
  wordLoading: boolean;
  translation: string;
}

const TranslationChallenge: React.FC<TranslationChallengeProps> = ({ 
  onTranslate, 
  wordLoading, 
  translation 
}) => {
  return (
    <View style={styles.learningSection}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Text style={styles.sectionIcon}>🌍</Text>
        </View>
        <View>
          <Text style={styles.sectionTitle}>Translation Challenge</Text>
          <Text style={styles.sectionSubtitle}>Test your understanding</Text>
        </View>
        <View style={styles.xpBadge}>
          <Text style={styles.xpText}>+50 XP</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.challengeButton}
        onPress={onTranslate}
        disabled={wordLoading}
      >
        {wordLoading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <>
            <Text style={styles.challengeButtonText}>Get Translation</Text>
            <Text style={styles.challengeButtonIcon}>✨</Text>
          </>
        )}
      </TouchableOpacity>
      {translation ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>English Translation:</Text>
          <Text style={styles.translationText}>{translation}</Text>
        </View>
      ) : null}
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
  xpBadge: {
    backgroundColor: '#F39C12',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 'auto',
  },
  xpText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  challengeButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 16,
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
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  translationText: {
    fontSize: 16,
    color: '#2C3E50',
    lineHeight: 24,
    fontWeight: '500',
  },
});

export default TranslationChallenge;