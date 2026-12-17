import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { sendResetCode } from '@/api/auth';
import TextField from '@/components/TextField';
import PrimaryButton from '@/components/PrimaryButton';
import { colors, spacing, typography } from '@/theme/theme';
import { AuthStackParamList } from '@/navigation/AuthStack';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export default function ForgotPasswordScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSend = async () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Enter the email associated with your account.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await sendResetCode(email.trim());
    } catch {
      // The screen always says a link was sent.
    } finally {
      setSent(true);
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Image source={require('../../assets/tcf-logo.png')} style={styles.logo} resizeMode="contain" accessibilityLabel="The Citizens Foundation" />
        <Text style={styles.title}>Forgot Password</Text>
        {sent ? (
          <Text style={styles.subtitle}>A link has been sent to your email. Open it to choose a new password.</Text>
        ) : (
          <>
            <Text style={styles.subtitle}>Enter your account email and we will send you a reset link.</Text>
            <View style={styles.form}>
              <TextField label="Email" placeholder="you@example.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <PrimaryButton title="Send reset link" onPress={handleSend} loading={loading} />
            </View>
          </>
        )}
        <Text style={styles.back} onPress={() => navigation.goBack()}>Back to Log In</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  logo: { width: 180, height: 68, alignSelf: 'center', marginBottom: spacing.xl },
  title: { ...typography.h1, color: colors.textPrimary, marginBottom: spacing.xs },
  subtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.xl },
  form: { width: '100%' },
  error: { ...typography.caption, color: colors.danger, marginBottom: spacing.sm },
  back: { ...typography.bodyBold, color: colors.primaryDark, textAlign: 'center', marginTop: spacing.lg },
});
