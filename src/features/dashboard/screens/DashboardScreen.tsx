import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ScreenContainer} from '../../../components/common/ScreenContainer';
import {LanguageToggle} from '../../../components/common/LanguageToggle';
import {AppButton} from '../../../components/common/AppButton';
import {useAppSelector, useAppDispatch} from '../../../hooks/redux';
import {useLanguageToggle} from '../../language/hooks/useLanguageToggle';
import {useTranslation} from '../../../hooks/useTranslation';
import {colors, spacing, typography} from '../../../theme/index';
import { WelcomeCard } from '../components/WelcomeCard';
import { logout } from '../../auth/authSlice';

export function DashboardScreen() {
  const dispatch = useAppDispatch();
  const mobile = useAppSelector(state => state.auth.mobile) ?? '';
  const {currentLanguage, loading, toggleLanguage} = useLanguageToggle();
  const t = useTranslation();

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.heading}>{t.dashboard.heading}</Text>
        <LanguageToggle value={currentLanguage} loading={loading} onToggle={toggleLanguage} />
      </View>
      <WelcomeCard mobile={mobile} language={currentLanguage} />
      <AppButton
        title={t.dashboard.logout}
        variant="outline"
        onPress={() => dispatch(logout())}
        style={styles.logoutButton}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  heading: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  logoutButton: {
    marginTop: spacing.xl,
  },
});
