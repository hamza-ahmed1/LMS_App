import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/api/client';
import TextField from '@/components/TextField';
import PrimaryButton from '@/components/PrimaryButton';
import { colors, spacing, typography } from '@/theme/theme';
import { AuthStackParamList } from '@/navigation/AuthStack';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" bounces={false}>
        <Image
          source={require('../../assets/tcf-logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="The Citizens Foundation"
        />
        <Text style={styles.welcome}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in with your campus email.</Text>

        <TextField
          label="Email"
          placeholder="you@student.tcf.org.pk"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoComplete="email"
        />
        <TextField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          isPassword
          autoComplete="password"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <PrimaryButton title="Sign in" onPress={handleLogin} loading={loading} style={styles.loginBtn} />

        <Text style={styles.forgot} onPress={() => navigation.navigate('ForgotPassword')}>
          Forgot your password?
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  scroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.xl },
  logo: { width: 200, height: 76, alignSelf: 'center', marginBottom: spacing.xl },
  welcome: { ...typography.h2, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary, marginTop: 4, marginBottom: spacing.lg },
  error: { ...typography.caption, color: colors.danger, marginBottom: spacing.sm },
  loginBtn: { marginTop: spacing.sm },
  forgot: { ...typography.bodyBold, color: colors.primaryDark, textAlign: 'center', marginTop: spacing.lg },
});
