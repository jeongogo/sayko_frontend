import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizSectionProps {
  questions: QuizQuestion[];
  quizAnswers: { [key: number]: number };
  onAnswerPress: (questionIndex: number, answerIndex: number, correctAnswer: number) => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({ 
  questions, 
  quizAnswers, 
  onAnswerPress 
}) => {
  return (
    <View style={styles.learningSection}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Text style={styles.sectionIcon}>🧠</Text>
        </View>
        <View>
          <Text style={styles.sectionTitle}>Knowledge Quiz</Text>
          <Text style={styles.sectionSubtitle}>Test what you learned</Text>
        </View>
        <View style={styles.xpBadge}>
          <Text style={styles.xpText}>+100 XP</Text>
        </View>
      </View>
      {questions.map((question, questionIndex) => (
        <View key={questionIndex} style={styles.quizGameCard}>
          <View style={styles.questionHeader}>
            <Text style={styles.questionNumber}>Q{questionIndex + 1}</Text>
            <View style={styles.questionDifficulty}>
              <Text style={styles.difficultyText}>🔥 Medium</Text>
            </View>
          </View>
          <Text style={styles.questionText}>{question.question}</Text>
          <View style={styles.optionsContainer}>
            {question.options.map((option, optionIndex) => (
              <TouchableOpacity
                key={optionIndex}
                style={[
                  styles.gameOptionButton,
                  quizAnswers[questionIndex] === optionIndex && styles.selectedGameOption
                ]}
                onPress={() => onAnswerPress(questionIndex, optionIndex, question.correctAnswer)}
              >
                <Text style={[
                  styles.optionLabel,
                  quizAnswers[questionIndex] === optionIndex && styles.selectedOptionLabel
                ]}>{String.fromCharCode(65 + optionIndex)}</Text>
                <Text style={[
                  styles.gameOptionText,
                  quizAnswers[questionIndex] === optionIndex && styles.selectedGameOptionText
                ]}>{option}</Text>
                {quizAnswers[questionIndex] === optionIndex && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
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
  quizGameCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E8F4FD',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  questionNumber: {
    backgroundColor: '#4A90E2',
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  questionDifficulty: {
    backgroundColor: '#F39C12',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  questionText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
    lineHeight: 24,
  },
  optionsContainer: {
    marginTop: 12,
  },
  gameOptionButton: {
    backgroundColor: '#F8FBFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E8F4FD',
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedGameOption: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  optionLabel: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#BDC3C7',
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 28,
    marginRight: 12,
  },
  selectedOptionLabel: {
    backgroundColor: '#FFFFFF',
    color: '#4A90E2',
  },
  gameOptionText: {
    fontSize: 15,
    color: '#2C3E50',
    fontWeight: '500',
    flex: 1,
  },
  selectedGameOptionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default QuizSection;