import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const Header = ({ currentStreak, totalXP }) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerCard}>
        <Text style={styles.appTitle}>
          <Text style={styles.koreanFlag}>🇰🇷</Text> Today's Hot Korean News
        </Text>
        <Text style={styles.subtitle}>Learn Korean with Today's Trending News - August 30, 2025</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    padding: 20,
    marginBottom: 0,
  },
  headerCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 30,
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 35,
    elevation: 15,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 10,
  },
  koreanFlag: {
    fontSize: 30,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    fontWeight: '400',
  },
});

export default Header;