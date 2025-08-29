import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HeaderProps {
  currentStreak: number;
  totalXP: number;
}

const Header: React.FC<HeaderProps> = ({ currentStreak, totalXP }) => {
  return (
    <View style={styles.headerGradient}>
      <View style={styles.appHeader}>
        <View style={styles.titleContainer}>
          <Text style={styles.appTitle}>🇰🇷 SayKo</Text>
          <Text style={styles.subtitle}>Learn Korean Daily</Text>
        </View>
        <View style={styles.streakContainer}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <Text style={styles.streakText}>Day {currentStreak}</Text>
          <Text style={styles.xpCounter}>{totalXP} XP</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerGradient: {
    backgroundColor: '#4A90E2',
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  titleContainer: {
    flex: 1,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#B8D4F0',
    fontWeight: '500',
  },
  streakContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  streakEmoji: {
    fontSize: 20,
  },
  streakText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
  },
  xpCounter: {
    color: '#FFD700',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default Header;