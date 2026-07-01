import React, {useRef, useState, useCallback} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  Text,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import {colors, radius, spacing, typography} from '../../theme/index';

interface OtpInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  errorMessage?: string;
}

export function OtpInput({length = 4, onComplete, errorMessage}: OtpInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(''));
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = useCallback(
    (text: string, index: number) => {
      // Take only last character to prevent double-input bug
      const char = text.replace(/[^0-9]/g, '').slice(-1);

      const newValues = [...values];
      newValues[index] = char;
      setValues(newValues);

      // Auto move to next box
      if (char && index < length - 1) {
        inputs.current[index + 1]?.focus();
      }

      // All filled → call onComplete
      const otp = newValues.join('');
      if (otp.length === length && !newValues.includes('')) {
        onComplete(otp);
        inputs.current[index]?.blur();
      }
    },
    [values, length, onComplete],
  );

  const handleKeyPress = useCallback(
    (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
      if (e.nativeEvent.key === 'Backspace') {
        const newValues = [...values];
        if (newValues[index]) {
          // Clear current box first
          newValues[index] = '';
          setValues(newValues);
        } else if (index > 0) {
          // Move to previous box and clear it
          newValues[index - 1] = '';
          setValues(newValues);
          inputs.current[index - 1]?.focus();
        }
      }
    },
    [values],
  );

  const handleBoxPress = useCallback((index: number) => {
    // Focus first empty box, or last box if all filled
    const firstEmpty = values.findIndex(v => v === '');
    const focusIndex = firstEmpty === -1 ? length - 1 : Math.min(firstEmpty, index);
    inputs.current[focusIndex]?.focus();
  }, [values, length]);

  return (
    <View>
      <View style={styles.row}>
        {Array(length)
          .fill(null)
          .map((_, index) => (
            <Pressable key={index} onPress={() => handleBoxPress(index)}>
              <TextInput
                ref={ref => {
                  inputs.current[index] = ref;
                }}
                style={[
                  styles.box,
                  values[index] ? styles.boxFilled : null,
                  errorMessage ? styles.boxError : null,
                ]}
                value={values[index]}
                onChangeText={text => handleChange(text, index)}
                onKeyPress={e => handleKeyPress(e, index)}
                keyboardType="number-pad"
                maxLength={2} // 2 to catch replacement, we slice to 1 in handleChange
                textContentType="oneTimeCode" // iOS auto-fill SMS OTP
                selectTextOnFocus
                cursorColor={colors.primary}
                selectionColor={colors.primary}
                textAlign="center"
                accessibilityLabel={`OTP digit ${index + 1}`}
              />
            </Pressable>
          ))}
      </View>
      {errorMessage ? (
        <Text style={styles.error}>{errorMessage}</Text>
      ) : null}
    </View>
  );
}

const BOX_SIZE = 56;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  boxFilled: {
    borderColor: colors.primary,
    backgroundColor: '#EBF2FF',
  },
  boxError: {
    borderColor: colors.error,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
