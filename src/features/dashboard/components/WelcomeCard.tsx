import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing, typography} from '../../../theme/index';
import {LanguageCode} from '../../../types/language';
import {useTranslation} from '../../../hooks/useTranslation';

interface WelcomeCardProps {
  mobile: string;
  language: LanguageCode;
}

function WelcomeCardBase({mobile, language}: WelcomeCardProps) {
  const t = useTranslation();

  return (
    <View style={styles.card}>
      <Text style={styles.welcome}>{t.dashboard.welcome}</Text>
      <Text style={styles.mobile}>{mobile}</Text>
      <Text style={styles.languageLabel}>
        {t.dashboard.currentLanguageLabel}{' '}
        <Text style={styles.languageValue}>
          {language === 'english' ? 'English' : 'हिंदी'}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
    elevation: 2,
  },
  welcome: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  mobile: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  languageLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  languageValue: {
    color: colors.primary,
    fontWeight: '700',
  },
});

export const WelcomeCard = memo(WelcomeCardBase);
