import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const QuizSection = ({ 
  questions, 
  quizAnswers, 
  onAnswerPress 
}) => {
  return (
    <View style={styles.learningSection}>
      <View style={styles.quizContainer}>
        <Text style={styles.sectionTitle}>🧠 Korean Comprehension Quiz</Text>
        
        {questions.map((question, questionIndex) => (
          <View key={questionIndex} style={styles.quizQuestion}>
            <Text style={styles.questionText}>{questionIndex + 1}. {question.question}</Text>
            <View style={styles.optionsContainer}>
              {question.options.map((option, optionIndex) => (
                <TouchableOpacity
                  key={optionIndex}
                  style={[
                    styles.quizOption,
                    quizAnswers[questionIndex] === optionIndex && styles.selectedOption
                  ]}
                  onPress={() => onAnswerPress(questionIndex, optionIndex, question.correctAnswer)}
                >
                  <Text style={[
                    styles.optionText,
                    quizAnswers[questionIndex] === optionIndex && styles.selectedOptionText
                  ]}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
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
  quizContainer: {
    backgroundColor: '#f7fafc',
    padding: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 20,
  },
  quizQuestion: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#cbd5e0',
  },
  questionText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
    lineHeight: 24,
  },
  optionsContainer: {
    marginTop: 15,
  },
  quizOption: {
    backgroundColor: '#f8fafc',
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
  },
  selectedOption: {
    backgroundColor: '#4ecdc4',
    borderColor: '#4ecdc4',
  },
  optionText: {
    fontSize: 15,
    color: '#2d3748',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default QuizSection;