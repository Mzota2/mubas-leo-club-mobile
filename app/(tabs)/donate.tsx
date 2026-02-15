import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DollarSign, Heart } from 'lucide-react-native';
import Button from '@/components/Button';
import { colors } from '@/constants/colors';

export default function DonateScreen() {
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');

  const [loading, setLoading] = useState(false);

  const PRESET_AMOUNTS = ['10', '25', '50', '100', '250', '500'];

  const handleDonate = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      Alert.alert(
        'Success',
        `Thank you for your donation of $${amount}!`,
        [{ text: 'OK', onPress: () => {
          setAmount('');
          setPurpose('');
        }}]
      );
    } catch {
      Alert.alert('Error', 'Donation failed. Please try again.');
    } finally {
      setLoading(false);
    }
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
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Heart size={48} color={colors.white} />
            </View>
            <Text style={styles.title}>Make a Donation</Text>
            <Text style={styles.subtitle}>Support MUBAS Leo Club initiatives</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Select Amount</Text>
            <View style={styles.presetAmounts}>
              {PRESET_AMOUNTS.map((preset) => (
                <Button
                  key={preset}
                  title={`$${preset}`}
                  onPress={() => setAmount(preset)}
                  variant={amount === preset ? 'primary' : 'outline'}
                  size="small"
                  style={styles.presetButton}
                />
              ))}
            </View>

            <View style={styles.customAmountContainer}>
              <Text style={styles.label}>Or Enter Custom Amount</Text>
              <View style={styles.amountInputContainer}>
                <DollarSign size={24} color={colors.gray} />
                <TextInput
                  style={styles.amountInput}
                  placeholder="0.00"
                  placeholderTextColor={colors.gray}
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            <View style={styles.purposeContainer}>
              <Text style={styles.label}>Purpose (Optional)</Text>
              <TextInput
                style={styles.purposeInput}
                placeholder="What is this donation for?"
                placeholderTextColor={colors.gray}
                value={purpose}
                onChangeText={setPurpose}
                multiline
                numberOfLines={4}
              />
            </View>

            <Button
              title="Donate Now"
              onPress={handleDonate}
              loading={loading}
              style={styles.donateButton}
            />

            <Text style={styles.secureText}>
              🔒 Secure payment powered by PayChangu
            </Text>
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
  scrollView: {
    flex: 1,
  },
  content: {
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
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 12,
  },
  presetAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  presetButton: {
    flex: 0,
    minWidth: 80,
  },
  customAmountContainer: {
    marginBottom: 24,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
    borderWidth: 2,
    borderColor: colors.lightGray,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '600',
    color: colors.black,
  },
  purposeContainer: {
    marginBottom: 24,
  },
  purposeInput: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.black,
    borderWidth: 2,
    borderColor: colors.lightGray,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  donateButton: {
    marginBottom: 16,
  },
  secureText: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.gray,
  },
});
