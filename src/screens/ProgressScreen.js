import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { progressApi } from '../services/progressApi';

const { width } = Dimensions.get('window');

const ProgressScreen = ({ navigation }) => {
  const { user, isAuthenticated, requireAuth } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalWordsLearned: 0,
    totalArticlesRead: 0,
    currentStreak: 0,
    longestStreak: 0,
    currentLevel: 1,
    experiencePoints: 0,
    nextLevelXP: 1000,
    weeklyGoal: 5,
    weeklyProgress: 0,
    todayStudyTime: 0,
    weekStudyTime: 0,
  });

  useEffect(() => {
    if (isAuthenticated) {
      loadProgress();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const loadProgress = async () => {
    if (!isAuthenticated) return;
    
    try {
      setLoading(true);
      const progressData = await progressApi.getProgress();
      setProgress(progressData);
      
      // Calculate derived stats from progress data
      const totalArticlesRead = progressData.articlesRead.length;
      const currentLevel = Math.floor(progressData.totalScore / 1000) + 1;
      const experiencePoints = progressData.totalScore;
      const nextLevelXP = currentLevel * 1000;
      
      setStats({
        totalWordsLearned: Math.floor(progressData.totalScore / 10), // Estimate: 10 points per word
        totalArticlesRead,
        currentStreak: progressData.currentStreak,
        longestStreak: progressData.currentStreak, // For now, same as current
        currentLevel,
        experiencePoints,
        nextLevelXP,
        weeklyGoal: 5,
        weeklyProgress: Math.min(progressData.currentStreak, 7), // Weekly progress based on streak
        todayStudyTime: 0, // Would need additional tracking
        weekStudyTime: 0, // Would need additional tracking
      });
    } catch (error) {
      console.error('Load progress error:', error);
      if (error.status === 401) {
        return;
      }
      
      Alert.alert(
        'Error Loading Progress',
        error.code === 'NETWORK_ERROR'
          ? 'Network error. Please check your connection.'
          : 'Failed to load your progress. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProgress();
    setRefreshing(false);
  };

  const [achievements, setAchievements] = useState([
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first lesson',
      icon: '👶',
      unlocked: true,
    },
    {
      id: '2',
      title: 'Word Collector',
      description: 'Learn 100 new words',
      icon: '📚',
      unlocked: true,
      progress: 127,
      target: 100,
    },
    {
      id: '3',
      title: 'Week Warrior',
      description: 'Study for 7 days straight',
      icon: '🔥',
      unlocked: true,
      progress: 7,
      target: 7,
    },
    {
      id: '4',
      title: 'News Reader',
      description: 'Read 50 news articles',
      icon: '📰',
      unlocked: false,
      progress: 23,
      target: 50,
    },
    {
      id: '5',
      title: 'Dedication Master',
      description: 'Study for 30 days straight',
      icon: '🏆',
      unlocked: false,
      progress: 7,
      target: 30,
    },
    {
      id: '6',
      title: 'Vocabulary Expert',
      description: 'Learn 500 new words',
      icon: '🧠',
      unlocked: false,
      progress: 127,
      target: 500,
    },
  ]);

  const levelProgress = (stats.experiencePoints / stats.nextLevelXP) * 100;
  const weeklyProgress = (stats.weeklyProgress / stats.weeklyGoal) * 100;

  const CircularProgress = ({ progress, size = 120, color = '#4ecdc4' }) => {
    return (
      <View style={[styles.circularProgress, { width: size, height: size }]}>
        <View style={[
          styles.circularProgressBackground,
          { width: size - 20, height: size - 20, borderRadius: (size - 20) / 2 }
        ]}>
          <View style={[
            styles.circularProgressFill,
            {
              width: size - 30,
              height: size - 30,
              borderRadius: (size - 30) / 2,
              backgroundColor: color,
            }
          ]}>
            <Text style={styles.progressPercentage}>{Math.round(progress)}%</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderAchievement = (achievement) => (
    <View key={achievement.id} style={[
      styles.achievementCard,
      achievement.unlocked && styles.unlockedAchievement
    ]}>
      <View style={styles.achievementHeader}>
        <Text style={[
          styles.achievementIcon,
          !achievement.unlocked && styles.lockedIcon
        ]}>
          {achievement.icon}
        </Text>
        <View style={styles.achievementInfo}>
          <Text style={[
            styles.achievementTitle,
            !achievement.unlocked && styles.lockedText
          ]}>
            {achievement.title}
          </Text>
          <Text style={[
            styles.achievementDescription,
            !achievement.unlocked && styles.lockedText
          ]}>
            {achievement.description}
          </Text>
        </View>
      </View>
      
      {achievement.progress !== undefined && achievement.target && (
        <View style={styles.achievementProgress}>
          <View style={styles.progressBarContainer}>
            <View style={[
              styles.progressBar,
              { width: `${Math.min((achievement.progress / achievement.target) * 100, 100)}%` }
            ]} />
          </View>
          <Text style={styles.progressText}>
            {achievement.progress}/{achievement.target}
          </Text>
        </View>
      )}
    </View>
  );

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.unauthenticatedContainer}>
          <Text style={styles.unauthenticatedIcon}>📊</Text>
          <Text style={styles.unauthenticatedTitle}>Sign In Required</Text>
          <Text style={styles.unauthenticatedText}>
            Please sign in to view your learning progress and achievements.
          </Text>
          <TouchableOpacity 
            style={styles.signInButton}
            onPress={() => navigation.navigate('SignIn')}
          >
            <Text style={styles.signInButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4ecdc4" />
          <Text style={styles.loadingText}>Loading your progress...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            <Text style={styles.chartIcon}>📊</Text> Learning Progress
          </Text>
          <Text style={styles.subtitle}>Track your Korean learning journey</Text>
        </View>

        {/* Current Level & XP */}
        <View style={styles.levelCard}>
          <View style={styles.levelContent}>
            <View style={styles.levelInfo}>
              <Text style={styles.levelLabel}>Current Level</Text>
              <Text style={styles.levelNumber}>{stats.currentLevel}</Text>
              <Text style={styles.xpText}>
                {stats.experiencePoints} / {stats.nextLevelXP} XP
              </Text>
            </View>
            <View style={styles.levelProgressContainer}>
              <View style={styles.levelProgressBar}>
                <View style={[
                  styles.levelProgressFill,
                  { width: `${levelProgress}%` }
                ]} />
              </View>
              <Text style={styles.levelProgressText}>
                {Math.round(levelProgress)}% to Level {stats.currentLevel + 1}
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, styles.streakCard]}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statNumber}>{stats.currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
            <Text style={styles.statSubtext}>Best: {stats.longestStreak} days</Text>
          </View>

          <View style={[styles.statCard, styles.wordsCard]}>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={styles.statNumber}>{stats.totalWordsLearned}</Text>
            <Text style={styles.statLabel}>Words Learned</Text>
            <Text style={styles.statSubtext}>Keep it up! 🎉</Text>
          </View>

          <View style={[styles.statCard, styles.articlesCard]}>
            <Text style={styles.statIcon}>📰</Text>
            <Text style={styles.statNumber}>{stats.totalArticlesRead}</Text>
            <Text style={styles.statLabel}>Articles Read</Text>
            <Text style={styles.statSubtext}>Stay informed! 📖</Text>
          </View>

          <View style={[styles.statCard, styles.timeCard]}>
            <Text style={styles.statIcon}>⏰</Text>
            <Text style={styles.statNumber}>{stats.todayStudyTime}</Text>
            <Text style={styles.statLabel}>Minutes Today</Text>
            <Text style={styles.statSubtext}>This week: {stats.weekStudyTime}min</Text>
          </View>
        </View>

        {/* Weekly Goal */}
        <View style={styles.goalCard}>
          <Text style={styles.goalTitle}>📅 Weekly Learning Goal</Text>
          <View style={styles.goalContent}>
            <View style={styles.goalStats}>
              <Text style={styles.goalProgress}>
                {stats.weeklyProgress} / {stats.weeklyGoal} days
              </Text>
              <Text style={styles.goalSubtext}>
                {stats.weeklyGoal - stats.weeklyProgress} days to go this week!
              </Text>
            </View>
            <View style={styles.goalProgressContainer}>
              <View style={styles.weeklyProgressBar}>
                <View style={[
                  styles.weeklyProgressFill,
                  { width: `${weeklyProgress}%` }
                ]} />
              </View>
              <Text style={styles.goalPercentage}>{Math.round(weeklyProgress)}%</Text>
            </View>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>🏆 Achievements</Text>
          <Text style={styles.achievementsSubtitle}>
            {achievements.filter(a => a.unlocked).length} of {achievements.length} unlocked
          </Text>
          
          <View style={styles.achievementsList}>
            {achievements.map(renderAchievement)}
          </View>
        </View>

        {/* Motivational Section */}
        <View style={styles.motivationCard}>
          <Text style={styles.motivationIcon}>🌟</Text>
          <Text style={styles.motivationTitle}>Keep Going!</Text>
          <Text style={styles.motivationText}>
            You're doing amazing! Consistency is key to mastering Korean. 
            Try to study a little every day to maintain your streak! 화이팅! 💪
          </Text>
          
          <TouchableOpacity 
            style={styles.motivationButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.motivationButtonText}>Study Now 📖</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  
  // Authentication Required State
  unauthenticatedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  unauthenticatedIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  unauthenticatedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 10,
    textAlign: 'center',
  },
  unauthenticatedText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  signInButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // Loading State
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#666666',
    marginTop: 15,
    textAlign: 'center',
  },
  
  // Header
  header: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    textAlign: 'center',
    marginBottom: 10,
  },
  chartIcon: {
    fontSize: 30,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    fontWeight: '400',
  },
  
  // Level Card
  levelCard: {
    backgroundColor: '#4ecdc4',
    margin: 20,
    borderRadius: 20,
    padding: 25,
  },
  levelContent: {
    alignItems: 'center',
  },
  levelInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  levelLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  levelNumber: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  xpText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  levelProgressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  levelProgressBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    marginBottom: 10,
  },
  levelProgressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  levelProgressText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    width: (width - 60) / 2,
    marginBottom: 15,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  streakCard: {
    backgroundColor: '#ff6b6b',
  },
  wordsCard: {
    backgroundColor: '#4ecdc4',
  },
  articlesCard: {
    backgroundColor: '#667eea',
  },
  timeCard: {
    backgroundColor: '#f093fb',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  statSubtext: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.8,
    textAlign: 'center',
  },
  
  // Goal Card
  goalCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 25,
    borderRadius: 20,
  },
  goalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
    textAlign: 'center',
  },
  goalContent: {
    alignItems: 'center',
  },
  goalStats: {
    alignItems: 'center',
    marginBottom: 15,
  },
  goalProgress: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4ecdc4',
    marginBottom: 5,
  },
  goalSubtext: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  goalProgressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  weeklyProgressBar: {
    width: '100%',
    height: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    marginBottom: 10,
  },
  weeklyProgressFill: {
    height: '100%',
    backgroundColor: '#4ecdc4',
    borderRadius: 6,
  },
  goalPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4ecdc4',
  },
  
  // Circular Progress
  circularProgress: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularProgressBackground: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularProgressFill: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressTextContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  
  // Achievements
  achievementsSection: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 5,
    textAlign: 'center',
  },
  achievementsSubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 20,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
  },
  unlockedAchievement: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#4ecdc4',
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  lockedIcon: {
    opacity: 0.3,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666666',
  },
  lockedText: {
    opacity: 0.5,
  },
  achievementProgress: {
    marginTop: 10,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4ecdc4',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'right',
  },
  
  // Motivation Card
  motivationCard: {
    backgroundColor: '#ffecd2',
    margin: 20,
    marginTop: 40,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  motivationIcon: {
    fontSize: 48,
    marginBottom: 15,
  },
  motivationTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
    textAlign: 'center',
  },
  motivationText: {
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 25,
  },
  motivationButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  motivationButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  bottomSpacing: {
    height: 30,
  },
});

export default ProgressScreen;