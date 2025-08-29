import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ActivityIndicator } from 'react-native';
import { WordExplanation } from '../types';

interface WordModalProps {
  visible: boolean;
  onClose: () => void;
  selectedWord: string;
  wordExplanation: WordExplanation | null;
  loading: boolean;
}

const WordModal: React.FC<WordModalProps> = ({
  visible,
  onClose,
  selectedWord,
  wordExplanation,
  loading
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#0095F6" />
              <Text style={styles.loadingText}>Analyzing word...</Text>
            </View>
          ) : wordExplanation ? (
            <>
              <Text style={styles.modalTitle}>Word Explanation</Text>
              <Text style={styles.wordText}>{selectedWord}</Text>
              
              <Text style={styles.modalSectionTitle}>Meaning</Text>
              <Text style={styles.meaning}>{wordExplanation.meaning}</Text>
              
              <Text style={styles.modalSectionTitle}>Pronunciation</Text>
              <Text style={styles.pronunciation}>{wordExplanation.pronunciation}</Text>
              
              {wordExplanation.examples && wordExplanation.examples.length > 0 && (
                <>
                  <Text style={styles.modalSectionTitle}>Examples</Text>
                  {wordExplanation.examples.map((example, index) => (
                    <Text key={index} style={styles.example}>
                      • {example}
                    </Text>
                  ))}
                </>
              )}
              
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 16,
    padding: 24,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4A90E2',
    textAlign: 'center',
    fontWeight: '500',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
    textAlign: 'center',
  },
  wordText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4A90E2',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 16,
    marginBottom: 8,
  },
  meaning: {
    fontSize: 16,
    color: '#2C3E50',
    lineHeight: 24,
    fontWeight: '500',
  },
  pronunciation: {
    fontSize: 16,
    color: '#4A90E2',
    fontStyle: 'italic',
    fontWeight: '500',
  },
  example: {
    fontSize: 15,
    color: '#7F8C8D',
    lineHeight: 22,
    marginBottom: 6,
  },
  closeButton: {
    backgroundColor: '#4A90E2',
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WordModal;