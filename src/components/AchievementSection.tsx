import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AchievementSectionProps {
  completedSections: { [key: string]: boolean };
}

const AchievementSection: React.FC<AchievementSectionProps> = ({ completedSections }) => {
  const wordsCompleted = Object.keys(completedSections).filter(key => key.startsWith('vocab_')).length;
  const translationCompleted = completedSections.translation ? 1 : 0;
  const quizCompleted = Object.keys(completedSections).filter(key => key.startsWith('quiz_')).length;

  return (
    <View style={styles.achievementSection}>
      <Text style={styles.achievementTitle}>🏆 Daily Progress</Text>
      <View style={styles.achievementGrid}>
        <View style={styles.achievementItem}>
          <Text style={styles.achievementIcon}>📚</Text>
          <Text style={styles.achievementLabel}>Words</Text>
          <Text style={styles.achievementCount}>{wordsCompleted}/4</Text>
        </View>
        <View style={styles.achievementItem}>
          <Text style={styles.achievementIcon}>🌍</Text>
          <Text style={styles.achievementLabel}>Translation</Text>
          <Text style={styles.achievementCount}>{translationCompleted}/1</Text>
        </View>
        <View style={styles.achievementItem}>
          <Text style={styles.achievementIcon}>🧠</Text>
          <Text style={styles.achievementLabel}>Quiz</Text>
          <Text style={styles.achievementCount}>{quizCompleted}/2</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  achievementSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  achievementTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
    textAlign: 'center',
  },
  achievementGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  achievementItem: {
    alignItems: 'center',
    flex: 1,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  achievementLabel: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
    marginBottom: 4,
  },
  achievementCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
});

export default AchievementSection;