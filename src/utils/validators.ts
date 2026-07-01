import {VALIDATION} from '../constants/validation';

export const isValidMobile = (mobile: string): boolean => VALIDATION.MOBILE_REGEX.test(mobile.trim());

export const isValidOtp = (otp: string): boolean => VALIDATION.OTP_REGEX.test(otp.trim());
