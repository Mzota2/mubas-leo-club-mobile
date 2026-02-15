import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, CheckCircle, RefreshCw, ArrowLeft } from 'lucide-react-native';
import Button from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';
import { colors } from '@/constants/colors';

export default function VerifyEmailScreen() {
  const { firebaseUser, sendVerificationEmail, verifyEmail } = useAuth();
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!firebaseUser) {
      router.replace('/(auth)/login');
    }
  }, [firebaseUser, router]);

  const handleSendVerification = async () => {
    setLoading(true);
    try {
      await sendVerificationEmail();
      setEmailSent(true);
      Alert.alert(
        'Verification Email Sent',
        'Please check your inbox and click the verification link. Then return here to verify your email.'
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send verification email');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = async () => {
    setVerifying(true);
    try {
      const verified = await verifyEmail();
      if (verified) {
        Alert.alert(
          'Email Verified!',
          'Your email has been verified successfully. You can now access all features.',
          [
            {
              text: 'Continue',
              onPress: () => router.replace('/(tabs)/home'),
            },
          ]
        );
      } else {
        Alert.alert(
          'Not Verified Yet',
          'Please check your email and click the verification link, then try again.'
        );
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to verify email');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color={colors.white} />
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Mail size={64} color={colors.white} />
          </View>

          <Text style={styles.title}>Verify Your Email</Text>
          <Text style={styles.subtitle}>
            We've sent a verification link to
          </Text>
          <Text style={styles.email}>{firebaseUser?.email}</Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Please check your email inbox and click on the verification link to
              activate your account.
            </Text>
          </View>

          {emailSent && (
            <View style={styles.successCard}>
              <CheckCircle size={24} color="#51CF66" />
              <Text style={styles.successText}>
                Verification email sent successfully!
              </Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <Button
              title="Resend Verification Email"
              onPress={handleSendVerification}
              loading={loading}
              style={styles.button}
            />

            <Button
              title="I've Verified My Email"
              onPress={handleVerifyEmail}
              loading={verifying}
              style={[styles.button, styles.verifyButton]}
            />
          </View>

          <TouchableOpacity
            onPress={() => router.replace('/(auth)/login')}
            style={styles.loginLink}
          >
            <Text style={styles.loginText}>
              Already verified? <Text style={styles.loginTextBold}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginBottom: 8,
    textAlign: 'center',
  },
  email: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 32,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    width: '100%',
  },
  infoText: {
    fontSize: 14,
    color: colors.white,
    lineHeight: 20,
    textAlign: 'center',
  },
  successCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(81, 207, 102, 0.2)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    width: '100%',
    gap: 12,
  },
  successText: {
    fontSize: 14,
    color: colors.white,
    fontWeight: '600',
    flex: 1,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  button: {
    backgroundColor: colors.white,
  },
  verifyButton: {
    backgroundColor: '#51CF66',
  },
  loginLink: {
    marginTop: 24,
    alignItems: 'center',
  },
  loginText: {
    color: colors.white,
    fontSize: 14,
  },
  loginTextBold: {
    fontWeight: 'bold',
  },
});

