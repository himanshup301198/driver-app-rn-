import React, {memo, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {AppButton} from '../../../components/common/AppButton';
import { OtpInput } from '../../../components/common/OtpInput';
import {useTranslation} from '../../../hooks/useTranslation';
import {colors, spacing, typography} from '../../../theme/index';

interface OtpFormProps {
  loading: boolean;
  onSubmit: (otp: string) => void;
  onResend: () => void;
}

function OtpFormBase({loading, onSubmit, onResend}: OtpFormProps) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const t = useTranslation();

  const handleComplete = (value: string) => {
    setOtp(value);
    setError('');
  };

  const handleSubmit = () => {
    if (otp.length < 4) {
      setError(t.otp.incompleteError);
      return;
    }
    onSubmit(otp);
  };

  return (
    <View style={styles.container}>
      <OtpInput length={4} onComplete={handleComplete} errorMessage={error} />

      <AppButton
        title={t.otp.verifyButton}
        loading={loading}
        onPress={handleSubmit}
        style={styles.button}
        testID="otp-submit-button"
      />

      <Pressable onPress={onResend} style={styles.resendRow}>
        <Text style={styles.resendText}>{t.otp.resendPrompt}</Text>
        <Text style={styles.resendLink}>{t.otp.resendLink}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.xl,
  },
  button: {
    marginTop: spacing.lg,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  resendText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  resendLink: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
});

export const OtpForm = memo(OtpFormBase);
