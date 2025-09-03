import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const CulturalSection = () => {
  return (
    <View style={styles.culturalSection}>
      <LinearGradient
        colors={['#ffecd2', '#fcb69f']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.culturalContainer}
      >
        <Text style={styles.sectionTitle}>🎎 Cultural Context</Text>
        
        <View style={styles.culturalItem}>
          <Text style={styles.culturalTerm}>'올다무 (OlDaMu)'</Text>
          <Text style={styles.culturalText}>
            : A popular Korean slang combining the first syllables of <Text style={styles.boldText}>올리브영 (Olive Young)</Text>, <Text style={styles.boldText}>다이소 (Daiso)</Text>, and <Text style={styles.boldText}>무신사 (Musinsa)</Text> - three major retail chains that foreign tourists love!
          </Text>
        </View>
        
        <View style={styles.culturalItem}>
          <Text style={styles.culturalTerm}>로드숍 (Roadshop)</Text>
          <Text style={styles.culturalText}>
            : Street-side retail stores, as opposed to large department stores or duty-free shops. These are more accessible and offer authentic Korean products.
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  culturalSection: {
    margin: 20,
  },
  culturalContainer: {
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#fed7aa',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
  },
  culturalItem: {
    marginBottom: 15,
  },
  culturalTerm: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
  },
  culturalText: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
  },
  boldText: {
    fontWeight: 'bold',
  },
});

export default CulturalSection;