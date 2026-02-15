import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { UserPlus } from 'lucide-react-native';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';
import { colors } from '@/constants/colors';
import { validateSignUpData, formatValidationErrors } from '@/utils/validation';

export default function RegisterScreen() {
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    userName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { signUp, signInWithGoogle } = useAuth();
  const router = useRouter();

  const handleRegister = async () => {
    // Validate all fields
    const validationErrors = validateSignUpData({
      ...formData,
      confirmPassword: formData.confirmPassword,
    });

    if (validationErrors.length > 0) {
      Alert.alert('Validation Error', formatValidationErrors(validationErrors));
      return;
    }

    setLoading(true);
    try {
      await signUp(formData.email, formData.password, {
        firstName: formData.firstName,
        middleName: formData.middleName || undefined,
        lastName: formData.lastName,
        userName: formData.userName,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
      });
      
      // Redirect to email verification screen
      Alert.alert(
        'Registration Successful!',
        'Please check your email to verify your account before signing in.',
        [
          {
            text: 'Verify Email',
            onPress: () => router.push('/(auth)/verify-email'),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      // Google sign-in will automatically create user and redirect
      // Email is automatically verified with Google
    } catch (error: any) {
      Alert.alert('Google Sign Up Failed', error.message || 'An error occurred');
    } finally {
      setGoogleLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <UserPlus size={48} color={colors.white} />
            </View>
            <Text style={styles.title}>Join Us</Text>
            <Text style={styles.subtitle}>MUBAS Leo Club</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="First Name *"
              placeholder="Emmanuel"
              value={formData.firstName}
              onChangeText={(value) => updateField('firstName', value)}
            />

            <Input
              label="Middle Name"
              placeholder="Mzota"
              value={formData.middleName}
              onChangeText={(value) => updateField('middleName', value)}
            />

            <Input
              label="Last Name *"
              placeholder="Chirambo"
              value={formData.lastName}
              onChangeText={(value) => updateField('lastName', value)}
            />

            <Input
              label="Username *"
              placeholder="leomzota"
              value={formData.userName}
              onChangeText={(value) => updateField('userName', value)}
              autoCapitalize="none"
            />

            <Input
              label="Email *"
              placeholder="your.email@example.com"
              value={formData.email}
              onChangeText={(value) => updateField('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Phone *"
              placeholder="+265981819389"
              value={formData.phone}
              onChangeText={(value) => updateField('phone', value)}
              keyboardType="phone-pad"
            />

            <Input
              label="Date of Birth *"
              placeholder="YYYY-MM-DD"
              value={formData.dateOfBirth}
              onChangeText={(value) => updateField('dateOfBirth', value)}
            />

            <Input
              label="Password *"
              placeholder="Create a strong password"
              value={formData.password}
              onChangeText={(value) => updateField('password', value)}
              secureTextEntry
            />

            <Input
              label="Confirm Password *"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChangeText={(value) => updateField('confirmPassword', value)}
              secureTextEntry
            />

            <Button
              title="Create Account"
              onPress={handleRegister}
              loading={loading}
              style={styles.registerButton}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              title="Sign Up with Google"
              onPress={handleGoogleSignUp}
              loading={googleLoading}
              style={styles.googleButton}
            />

            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.loginLink}
            >
              <Text style={styles.loginText}>
                Already have an account? <Text style={styles.loginTextBold}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: colors.white,
    opacity: 0.9,
  },
  form: {
    width: '100%',
  },
  registerButton: {
    marginTop: 8,
    backgroundColor: colors.white,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dividerText: {
    color: colors.white,
    fontSize: 14,
    opacity: 0.8,
  },
  googleButton: {
    marginTop: 0,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  loginLink: {
    marginTop: 24,
    marginBottom: 24,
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
