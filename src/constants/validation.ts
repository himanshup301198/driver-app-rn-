export const VALIDATION = {
  MOBILE_REGEX: /^[6-9]\d{9}$/, // Indian 10-digit mobile starting 6-9
  OTP_LENGTH: 4,
  OTP_REGEX: /^\d{4}$/,
} as const;
