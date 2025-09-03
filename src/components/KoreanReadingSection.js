import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const KoreanReadingSection = ({ article, onWordPress }) => {
  const renderClickableText = (text) => {
    const words = text.split(/(\s+)/);
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?;:]/g, '').trim();
      if (cleanWord.length > 1 && /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(cleanWord)) {
        return (
          <Text
            key={index}
            style={styles.clickableWord}
            onPress={() => onWordPress(cleanWord)}
          >
            {word}
          </Text>
        );
      }
      return <Text key={index}>{word}</Text>;
    });
  };

  return (
    <View style={styles.learningSection}>
      <View style={styles.koreanTextContainer}>
        <Text style={styles.sectionTitle}>🇰🇷 Korean Original Text</Text>
        
        <View style={styles.highlightSentence}>
          <Text style={styles.koreanText}>
            {renderClickableText('"외국인 관광객들이 한국에서 쓴 국내 카드 사용액이 사상 최대치를 경신했다."')}
          </Text>
          <Text style={styles.listenButton}>🔊 Listen</Text>
        </View>
        
        <View style={styles.highlightSentence}>
          <Text style={styles.koreanText}>
            {renderClickableText('"방한 외국인들이 면세점 대신 로드숍 쇼핑을 택하면서 올리브영·다이소·무신사 등 \'올다무\' 매장이 외국인 소비의 중심으로 부상했다."')}
          </Text>
          <Text style={styles.listenButton}>🔊 Listen</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  learningSection: {
    margin: 20,
  },
  koreanTextContainer: {
    backgroundColor: '#fff5f5',
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b6b',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
  },
  highlightSentence: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fed7d7',
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  koreanText: {
    fontSize: 17,
    lineHeight: 26,
    color: '#4a5568',
    fontWeight: '500',
    flex: 1,
    marginRight: 10,
  },
  clickableWord: {
    color: '#4A90E2',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 2,
    borderRadius: 4,
  },
  listenButton: {
    backgroundColor: '#4ecdc4',
    color: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default KoreanReadingSection;