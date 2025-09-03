import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FooterSection = () => {
  return (
    <View style={styles.footerSection}>
      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>
          💡 <Text style={styles.boldText}>Learn Korean with Real News!</Text> - Stay updated with Korea's trending topics while improving your language skills!
        </Text>
        <Text style={styles.footerText}>
          Grammar, vocabulary, culture, and pronunciation - all in one place! 🇰🇷
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footerSection: {
    margin: 20,
    marginTop: 50,
  },
  footerContainer: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#666666',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 10,
  },
  boldText: {
    fontWeight: 'bold',
  },
});

export default FooterSection;