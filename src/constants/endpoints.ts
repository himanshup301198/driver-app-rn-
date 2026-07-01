export const BASE_URL = 'https://www.tatd.in/app-api';

export const ENDPOINTS = {
  LOGIN: `${BASE_URL}/driver/login/driver-login.php`,
  VERIFY_OTP: `${BASE_URL}/driver/driver-job/verify-otp-login.php`,
  SWITCH_LANGUAGE: `${BASE_URL}/driver/trusted-driver/switch-language-api.php`,
} as const;

export const APP_META = {
  APP_VERSION: '2.37',
  APP_TYPE: 'android',
  USER_TYPE: 'Driver',
} as const;

export const API_TIMEOUT_MS = 15000;
