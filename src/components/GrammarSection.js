import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GrammarSection = () => {
  return (
    <View style={styles.grammarSection}>
      <View style={styles.grammarContainer}>
        <Text style={styles.sectionTitle}>📚 Grammar & Expression Analysis</Text>
        
        <View style={styles.grammarItem}>
          <Text style={styles.grammarTerm}>A이/가 B을/를 경신했다</Text>
          <Text style={styles.meaningText}>
            <Text style={styles.boldText}>Meaning:</Text> A has broken/exceeded B (record)
          </Text>
          <Text style={styles.exampleText}>
            <Text style={styles.boldText}>Example:</Text> 그 선수가 세계 기록을 경신했다. (The athlete broke the world record.)
          </Text>
        </View>
        
        <View style={styles.grammarItem}>
          <Text style={styles.grammarTerm}>A 대신 B을/를 택하다</Text>
          <Text style={styles.meaningText}>
            <Text style={styles.boldText}>Meaning:</Text> To choose B instead of A
          </Text>
          <Text style={styles.exampleText}>
            <Text style={styles.boldText}>Example:</Text> 버스 대신 지하철을 택했다. (I chose the subway instead of the bus.)
          </Text>
        </View>
        
        <View style={styles.grammarItem}>
          <Text style={styles.grammarTerm}>A(으)로 부상하다</Text>
          <Text style={styles.meaningText}>
            <Text style={styles.boldText}>Meaning:</Text> To emerge/rise as A
          </Text>
          <Text style={styles.exampleText}>
            <Text style={styles.boldText}>Example:</Text> 새로운 스타로 부상했다. (Emerged as a new star.)
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  grammarSection: {
    margin: 20,
  },
  grammarContainer: {
    backgroundColor: '#f8f9ff',
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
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
  grammarItem: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c3dafe',
  },
  grammarTerm: {
    fontWeight: 'bold',
    color: '#667eea',
    backgroundColor: '#e6edff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 14,
    marginBottom: 8,
  },
  meaningText: {
    fontSize: 15,
    color: '#4a5568',
    marginBottom: 5,
    lineHeight: 20,
  },
  exampleText: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 20,
  },
  boldText: {
    fontWeight: 'bold',
  },
});

export default GrammarSection;