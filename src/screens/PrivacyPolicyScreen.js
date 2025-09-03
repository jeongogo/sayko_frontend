import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const PrivacyPolicyScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last updated: December 2024</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Information We Collect</Text>
            <Text style={styles.sectionText}>
              When you use SayKo, we may collect the following information:
            </Text>
            <Text style={styles.bulletPoint}>• Account information (email, username, learning preferences)</Text>
            <Text style={styles.bulletPoint}>• Learning progress and quiz results</Text>
            <Text style={styles.bulletPoint}>• Favorite articles and vocabulary items</Text>
            <Text style={styles.bulletPoint}>• App usage analytics to improve our service</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
            <Text style={styles.sectionText}>
              We use your information to:
            </Text>
            <Text style={styles.bulletPoint}>• Provide personalized Korean learning content</Text>
            <Text style={styles.bulletPoint}>• Track your learning progress</Text>
            <Text style={styles.bulletPoint}>• Send you relevant news articles based on your level</Text>
            <Text style={styles.bulletPoint}>• Improve our app features and user experience</Text>
            <Text style={styles.bulletPoint}>• Send important app updates and notifications</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Data Storage and Security</Text>
            <Text style={styles.sectionText}>
              Your data security is important to us:
            </Text>
            <Text style={styles.bulletPoint}>• All data is encrypted in transit and at rest</Text>
            <Text style={styles.bulletPoint}>• We use industry-standard security measures</Text>
            <Text style={styles.bulletPoint}>• Your password is securely hashed and never stored in plain text</Text>
            <Text style={styles.bulletPoint}>• We regularly update our security practices</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>4. Information Sharing</Text>
            <Text style={styles.sectionText}>
              We do not sell, trade, or otherwise transfer your personal information to third parties except:
            </Text>
            <Text style={styles.bulletPoint}>• With your explicit consent</Text>
            <Text style={styles.bulletPoint}>• To comply with legal requirements</Text>
            <Text style={styles.bulletPoint}>• To protect our rights and safety</Text>
            <Text style={styles.bulletPoint}>• With trusted service providers who help us operate our app</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>5. News Content</Text>
            <Text style={styles.sectionText}>
              Regarding the Korean news articles we provide:
            </Text>
            <Text style={styles.bulletPoint}>• Articles are sourced from public Korean news outlets</Text>
            <Text style={styles.bulletPoint}>• We provide translations and explanations for educational purposes</Text>
            <Text style={styles.bulletPoint}>• All original content rights belong to their respective publishers</Text>
            <Text style={styles.bulletPoint}>• We use this content under fair use for educational purposes</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>6. Your Rights</Text>
            <Text style={styles.sectionText}>
              You have the right to:
            </Text>
            <Text style={styles.bulletPoint}>• Access your personal data</Text>
            <Text style={styles.bulletPoint}>• Correct inaccurate information</Text>
            <Text style={styles.bulletPoint}>• Delete your account and associated data</Text>
            <Text style={styles.bulletPoint}>• Export your learning data</Text>
            <Text style={styles.bulletPoint}>• Opt-out of non-essential communications</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>7. Cookies and Analytics</Text>
            <Text style={styles.sectionText}>
              We use cookies and similar technologies to:
            </Text>
            <Text style={styles.bulletPoint}>• Keep you logged in</Text>
            <Text style={styles.bulletPoint}>• Remember your preferences</Text>
            <Text style={styles.bulletPoint}>• Analyze app usage patterns</Text>
            <Text style={styles.bulletPoint}>• Improve our services</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>8. Children's Privacy</Text>
            <Text style={styles.sectionText}>
              SayKo is designed for users 13 years and older. We do not knowingly collect personal information from children under 13. If we become aware that we have collected such information, we will take steps to delete it promptly.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>9. Changes to This Policy</Text>
            <Text style={styles.sectionText}>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>10. Contact Us</Text>
            <Text style={styles.sectionText}>
              If you have any questions about this Privacy Policy, please contact us:
            </Text>
            <Text style={styles.bulletPoint}>• Email: privacy@sayko.app</Text>
            <Text style={styles.bulletPoint}>• Support: support@sayko.app</Text>
            <Text style={styles.bulletPoint}>• We typically respond within 2-3 business days</Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By using SayKo, you agree to the collection and use of information in accordance with this Privacy Policy.
            </Text>
            <Text style={styles.footerSubText}>
              Thank you for trusting SayKo with your Korean learning journey! 🇰🇷
            </Text>
          </View>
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
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 50, // Account for status bar
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    paddingRight: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4ecdc4',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a202c',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  lastUpdated: {
    fontSize: 14,
    color: '#718096',
    fontStyle: 'italic',
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#4a5568',
    lineHeight: 24,
    marginBottom: 12,
  },
  bulletPoint: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
    marginBottom: 8,
    paddingLeft: 8,
  },
  footer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#1a202c',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 12,
    fontWeight: '600',
  },
  footerSubText: {
    fontSize: 14,
    color: '#4ecdc4',
    textAlign: 'center',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 30,
  },
});

export default PrivacyPolicyScreen;