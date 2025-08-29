import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface CelebrationAnimationProps {
  isVisible: boolean;
  animation: Animated.Value;
}

const CelebrationAnimation: React.FC<CelebrationAnimationProps> = ({ 
  isVisible, 
  animation 
}) => {
  if (!isVisible) return null;

  return (
    <Animated.View 
      style={[
        styles.celebrationContainer,
        {
          opacity: animation,
          transform: [{
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1.2],
            })
          }]
        }
      ]}
    >
      <Text style={styles.celebrationEmoji}>🎉</Text>
      <Text style={styles.celebrationText}>Amazing Progress!</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  celebrationContainer: {
    position: 'absolute',
    top: '40%',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
  },
  celebrationEmoji: {
    fontSize: 60,
    marginBottom: 8,
  },
  celebrationText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
    textAlign: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default CelebrationAnimation;