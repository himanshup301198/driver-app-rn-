import * as yup from 'yup';
import {VALIDATION} from '../../constants/validation';
import {STRINGS} from '../../constants/strings';

export const loginSchema = yup.object({
  mobile: yup
    .string()
    .trim()
    .required(STRINGS.INVALID_MOBILE)
    .matches(VALIDATION.MOBILE_REGEX, STRINGS.INVALID_MOBILE),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;

export const otpSchema = yup.object({
  otp: yup.string().trim().required(STRINGS.INVALID_OTP).matches(VALIDATION.OTP_REGEX, STRINGS.INVALID_OTP),
});

export type OtpFormValues = yup.InferType<typeof otpSchema>;
