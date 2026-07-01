import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import {ScreenContainer} from '../../../components/common/ScreenContainer';
import {OtpForm} from '../components/OtpForm';
import {useOtpVerification} from '../hooks/useOtpVerification';
import {useTranslation} from '../../../hooks/useTranslation';
import {RootStackParamList} from '../../../types/navigation';
import {colors, spacing, typography} from '../../../theme/index';

type OtpRouteProp = RouteProp<RootStackParamList, 'OtpVerification'>;

export function OtpVerificationScreen() {
  const route = useRoute<OtpRouteProp>();
  const {mobile} = route.params;
  const {loading, submitOtp, resendOtp} = useOtpVerification(mobile);
  const t = useTranslation();

  // Mask mobile: show first 2 and last 2 digits only e.g. 98******12
  const maskedMobile =
    mobile.length === 10
      ? `${mobile.slice(0, 2)}${'*'.repeat(6)}${mobile.slice(-2)}`
      : mobile;

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.otp.title}</Text>
        <Text style={styles.subtitle}>
          {t.otp.subtitlePrefix}{'\n'}
          <Text style={styles.mobile}>{maskedMobile}</Text>
        </Text>
      </View>
      <OtpForm loading={loading} onSubmit={submitOtp} onResend={resendOtp} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
    lineHeight: 22,
  },
  mobile: {
    color: colors.primary,
    fontWeight: '700',
  },
});
