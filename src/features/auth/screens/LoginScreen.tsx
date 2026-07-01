import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ScreenContainer} from '../../../components/common/ScreenContainer';
import {LoginForm} from '../components/LoginForm';
import {useLogin} from '../hooks/useLogin';
import {useTranslation} from '../../../hooks/useTranslation';
import {colors, spacing, typography} from '../../../theme/index';

export function LoginScreen() {
  const {loading, submitLogin} = useLogin();
  const t = useTranslation();

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.login.title}</Text>
        <Text style={styles.subtitle}>{t.login.subtitle}</Text>
      </View>
      <LoginForm loading={loading} onSubmit={submitLogin} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
