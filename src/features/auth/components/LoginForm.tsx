import React, {memo} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {View} from 'react-native';
import {AppTextInput} from '../../../components/common/AppTextInput';
import {AppButton} from '../../../components/common/AppButton';
import {loginSchema, LoginFormValues} from '../auth.schema';
import {useTranslation} from '../../../hooks/useTranslation';
import {spacing} from '../../../theme/index';

interface LoginFormProps {
  loading: boolean;
  onSubmit: (mobile: string) => void;
}

function LoginFormBase({loading, onSubmit}: LoginFormProps) {
  const t = useTranslation();
  const {control, handleSubmit, formState: {errors}} = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {mobile: ''},
    mode: 'onSubmit',
  });

  return (
    <View style={{marginTop: spacing.lg}}>
      <Controller
        control={control}
        name="mobile"
        render={({field: {onChange, onBlur, value}}) => (
          <AppTextInput
            label={t.login.mobileLabel}
            placeholder={t.login.mobilePlaceholder}
            keyboardType="number-pad"
            maxLength={10}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            errorMessage={errors.mobile?.message}
            testID="login-mobile-input"
          />
        )}
      />
      <AppButton
        title={t.login.sendOtp}
        loading={loading}
        onPress={handleSubmit(values => onSubmit(values.mobile.trim()))}
        testID="login-submit-button"
      />
    </View>
  );
}

export const LoginForm = memo(LoginFormBase);
