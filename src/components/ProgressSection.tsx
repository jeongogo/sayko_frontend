import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface ProgressSectionProps {
  progressAnimation: Animated.Value;
}

const ProgressSection: React.FC<ProgressSectionProps> = ({ progressAnimation }) => {
  return (
    <View style={styles.progressSection}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressTitle}>Today's Challenge</Text>
        <Text style={styles.progressSubtitle}>Complete all sections to level up!</Text>
      </View>
      <View style={styles.progressBar}>
        <Animated.View 
          style={[
            styles.progressFill,
            {
              width: progressAnimation.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
                extrapolate: 'clamp',
              }),
            }
          ]} 
        />
      </View>
      <Animated.Text style={styles.progressText}>
        {progressAnimation.interpolate({
          inputRange: [0, 100],
          outputRange: ['0%', '100%'],
        })} Complete
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  progressSection: {
    paddingHorizontal: 20,
    backgroundColor: '#4A90E2',
    paddingBottom: 30,
  },
  progressHeader: {
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#B8D4F0',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 4,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#B8D4F0',
    textAlign: 'right',
  },
});

export default ProgressSection;