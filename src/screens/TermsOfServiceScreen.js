import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const TermsOfServiceScreen = ({ navigation }) => {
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
        <Text style={styles.headerTitle}>Terms of Service</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.lastUpdated}>Last updated: December 2024</Text>

          <View style={styles.introSection}>
            <Text style={styles.introText}>
              Welcome to SayKo! These Terms of Service ("Terms") govern your use of our Korean learning application. By using SayKo, you agree to be bound by these Terms.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
            <Text style={styles.sectionText}>
              By accessing or using SayKo, you agree to comply with and be bound by these Terms and our Privacy Policy. If you do not agree with these Terms, please do not use our service.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Description of Service</Text>
            <Text style={styles.sectionText}>
              SayKo is a Korean language learning application that provides:
            </Text>
            <Text style={styles.bulletPoint}>• Daily Korean news articles with translations</Text>
            <Text style={styles.bulletPoint}>• Vocabulary learning tools and flashcards</Text>
            <Text style={styles.bulletPoint}>• Grammar explanations and examples</Text>
            <Text style={styles.bulletPoint}>• Cultural context and background information</Text>
            <Text style={styles.bulletPoint}>• Interactive quizzes and progress tracking</Text>
            <Text style={styles.bulletPoint}>• Audio pronunciation guides</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. User Accounts</Text>
            <Text style={styles.sectionText}>
              When creating an account, you agree to:
            </Text>
            <Text style={styles.bulletPoint}>• Provide accurate and complete information</Text>
            <Text style={styles.bulletPoint}>• Maintain the security of your account credentials</Text>
            <Text style={styles.bulletPoint}>• Be responsible for all activities under your account</Text>
            <Text style={styles.bulletPoint}>• Notify us immediately of any unauthorized access</Text>
            <Text style={styles.bulletPoint}>• Use the service only for lawful educational purposes</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>4. Acceptable Use</Text>
            <Text style={styles.sectionText}>
              You agree NOT to:
            </Text>
            <Text style={styles.bulletPoint}>• Use the service for any illegal or unauthorized purpose</Text>
            <Text style={styles.bulletPoint}>• Attempt to gain unauthorized access to our systems</Text>
            <Text style={styles.bulletPoint}>• Share your account credentials with others</Text>
            <Text style={styles.bulletPoint}>• Copy, distribute, or modify our content without permission</Text>
            <Text style={styles.bulletPoint}>• Use automated tools to access our service</Text>
            <Text style={styles.bulletPoint}>• Upload harmful or malicious content</Text>
            <Text style={styles.bulletPoint}>• Interfere with other users' experience</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>5. Content and Intellectual Property</Text>
            <Text style={styles.sectionText}>
              Regarding content ownership:
            </Text>
            <Text style={styles.bulletPoint}>• Korean news articles belong to their original publishers</Text>
            <Text style={styles.bulletPoint}>• Our translations, explanations, and educational materials are our property</Text>
            <Text style={styles.bulletPoint}>• You retain ownership of any content you create (notes, progress data)</Text>
            <Text style={styles.bulletPoint}>• We use news content under fair use for educational purposes</Text>
            <Text style={styles.bulletPoint}>• You grant us permission to use your feedback to improve our service</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>6. Educational Use</Text>
            <Text style={styles.sectionText}>
              SayKo is designed for educational purposes:
            </Text>
            <Text style={styles.bulletPoint}>• Content is provided for Korean language learning</Text>
            <Text style={styles.bulletPoint}>• News articles are used to provide real-world context</Text>
            <Text style={styles.bulletPoint}>• We do not endorse the views expressed in news articles</Text>
            <Text style={styles.bulletPoint}>• Users should verify news information from original sources</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>7. Subscription and Payments</Text>
            <Text style={styles.sectionText}>
              For premium features (if applicable):
            </Text>
            <Text style={styles.bulletPoint}>• Subscription fees are charged in advance</Text>
            <Text style={styles.bulletPoint}>• Subscriptions automatically renew unless canceled</Text>
            <Text style={styles.bulletPoint}>• Refunds are subject to app store policies</Text>
            <Text style={styles.bulletPoint}>• We may change pricing with 30 days notice</Text>
            <Text style={styles.bulletPoint}>• Free features remain available to all users</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>8. Disclaimers</Text>
            <Text style={styles.sectionText}>
              Please note:
            </Text>
            <Text style={styles.bulletPoint}>• Our service is provided "as is" without warranties</Text>
            <Text style={styles.bulletPoint}>• We do not guarantee uninterrupted service</Text>
            <Text style={styles.bulletPoint}>• Educational content may contain errors or omissions</Text>
            <Text style={styles.bulletPoint}>• We are not responsible for third-party content or links</Text>
            <Text style={styles.bulletPoint}>• Learning outcomes may vary by individual</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>9. Limitation of Liability</Text>
            <Text style={styles.sectionText}>
              To the maximum extent permitted by law, SayKo shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of our service.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>10. Termination</Text>
            <Text style={styles.sectionText}>
              We may terminate or suspend your account if:
            </Text>
            <Text style={styles.bulletPoint}>• You violate these Terms of Service</Text>
            <Text style={styles.bulletPoint}>• You engage in fraudulent activity</Text>
            <Text style={styles.bulletPoint}>• You cause harm to other users or our service</Text>
            <Text style={styles.bulletPoint}>• Required by law or legal process</Text>
            <Text style={styles.sectionText}>
              You may delete your account at any time through the app settings.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>11. Changes to Terms</Text>
            <Text style={styles.sectionText}>
              We reserve the right to modify these Terms at any time. We will notify users of significant changes through the app or email. Your continued use of SayKo after changes constitutes acceptance of the new Terms.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>12. Governing Law</Text>
            <Text style={styles.sectionText}>
              These Terms are governed by the laws of the jurisdiction where SayKo is operated. Any disputes will be resolved through binding arbitration or in the courts of that jurisdiction.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>13. Contact Information</Text>
            <Text style={styles.sectionText}>
              For questions about these Terms, please contact us:
            </Text>
            <Text style={styles.bulletPoint}>• Email: legal@sayko.app</Text>
            <Text style={styles.bulletPoint}>• Support: support@sayko.app</Text>
            <Text style={styles.bulletPoint}>• We aim to respond within 2-3 business days</Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By using SayKo, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
            </Text>
            <Text style={styles.footerSubText}>
              Happy learning! 한국어 공부 화이팅! 🇰🇷📚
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
  introSection: {
    backgroundColor: '#4ecdc4',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  introText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    textAlign: 'center',
    fontWeight: '500',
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

export default TermsOfServiceScreen;