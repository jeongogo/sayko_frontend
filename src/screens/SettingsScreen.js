import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';

const SettingsScreen = ({ navigation }) => {
  const { user, isAuthenticated, signOut } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const handlePrivacyPolicy = () => {
    navigation.navigate('PrivacyPolicy');
  };

  const handleTermsOfService = () => {
    navigation.navigate('TermsOfService');
  };

  const handleAboutUs = () => {
    Alert.alert(
      'About SayKo',
      'SayKo helps you learn Korean through real news articles. Stay updated with Korea\'s trending topics while improving your language skills!\n\nVersion: 1.0.0'
    );
  };

  const handleContactUs = () => {
    Alert.alert('Contact Us', 'Email: support@sayko.app\n\nWe\'d love to hear your feedback!');
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            Alert.alert('Signed Out', 'You have been successfully signed out.');
          },
        },
      ]
    );
  };

  const handleSignIn = () => {
    navigation.navigate('SignIn');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>⚙️ Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your learning experience</Text>
          {isAuthenticated && (
            <Text style={styles.userInfo}>Welcome, {user?.username}!</Text>
          )}
        </View>

        {/* Authentication Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 Account</Text>
          
          {isAuthenticated ? (
            <>
              <View style={styles.userCard}>
                <Text style={styles.userName}>{user?.username}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                <Text style={styles.userLevel}>Level: {user?.learningLevel}</Text>
              </View>
              
              <TouchableOpacity style={styles.buttonItem} onPress={handleSignOut}>
                <View style={styles.buttonInfo}>
                  <Text style={styles.buttonTitle}>🚪 Sign Out</Text>
                  <Text style={styles.buttonDescription}>Sign out of your account</Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity style={styles.buttonItem} onPress={handleSignIn}>
              <View style={styles.buttonInfo}>
                <Text style={styles.buttonTitle}>🔑 Sign In</Text>
                <Text style={styles.buttonDescription}>Sign in to save favorites and track progress</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* App Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📱 App Settings</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>🔔 Push Notifications</Text>
              <Text style={styles.settingDescription}>Get notified about daily news and learning reminders</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#cbd5e0', true: '#4ecdc4' }}
              thumbColor={notifications ? '#FFFFFF' : '#FFFFFF'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>🌙 Dark Mode</Text>
              <Text style={styles.settingDescription}>Switch to dark theme for comfortable reading</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#cbd5e0', true: '#4ecdc4' }}
              thumbColor={darkMode ? '#FFFFFF' : '#FFFFFF'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>🔊 Auto-play Audio</Text>
              <Text style={styles.settingDescription}>Automatically play Korean pronunciation</Text>
            </View>
            <Switch
              value={autoPlay}
              onValueChange={setAutoPlay}
              trackColor={{ false: '#cbd5e0', true: '#4ecdc4' }}
              thumbColor={autoPlay ? '#FFFFFF' : '#FFFFFF'}
            />
          </View>
        </View>

        {/* Learning Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 Learning Settings</Text>
          
          <TouchableOpacity style={styles.buttonItem}>
            <View style={styles.buttonInfo}>
              <Text style={styles.buttonTitle}>🎯 Difficulty Level</Text>
              <Text style={styles.buttonDescription}>Currently: Intermediate (중급)</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonItem}>
            <View style={styles.buttonInfo}>
              <Text style={styles.buttonTitle}>🌍 Language Preference</Text>
              <Text style={styles.buttonDescription}>Interface: English, Learning: Korean</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Support & Legal Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🤝 Support & Legal</Text>
          
          <TouchableOpacity style={styles.buttonItem} onPress={handleAboutUs}>
            <View style={styles.buttonInfo}>
              <Text style={styles.buttonTitle}>ℹ️ About SayKo</Text>
              <Text style={styles.buttonDescription}>Version and app information</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonItem} onPress={handleContactUs}>
            <View style={styles.buttonInfo}>
              <Text style={styles.buttonTitle}>📧 Contact Us</Text>
              <Text style={styles.buttonDescription}>Get help or send feedback</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonItem} onPress={handlePrivacyPolicy}>
            <View style={styles.buttonInfo}>
              <Text style={styles.buttonTitle}>🔒 Privacy Policy</Text>
              <Text style={styles.buttonDescription}>How we protect your data</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonItem} onPress={handleTermsOfService}>
            <View style={styles.buttonInfo}>
              <Text style={styles.buttonTitle}>📋 Terms of Service</Text>
              <Text style={styles.buttonDescription}>App usage terms and conditions</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            💡 Made with ❤️ for Korean learners worldwide
          </Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  userInfo: {
    fontSize: 16,
    color: '#4ecdc4',
    fontWeight: '600',
    marginTop: 8,
  },
  section: {
    backgroundColor: '#ffffff',
    margin: 16,
    marginTop: 8,
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f7fafc',
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a202c',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 18,
  },
  buttonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f7fafc',
  },
  buttonInfo: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a202c',
    marginBottom: 4,
  },
  buttonDescription: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 18,
  },
  arrow: {
    fontSize: 24,
    color: '#cbd5e0',
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    margin: 20,
    padding: 20,
  },
  footerText: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 10,
  },
  versionText: {
    fontSize: 14,
    color: '#a0aec0',
    textAlign: 'center',
  },
  userCard: {
    backgroundColor: '#f7fafc',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 8,
  },
  userLevel: {
    fontSize: 14,
    color: '#4ecdc4',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  bottomSpacing: {
    height: 100,
  },
});

export default SettingsScreen;