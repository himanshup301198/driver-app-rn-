export interface LoginRequestDto {
  mobile: string;
  user_type: string;
  app_version: string;
  app_type: string;
}

export interface LoginResponseDto {
  mobile: string;
}

export interface VerifyOtpRequestDto {
  mobile: string;
  otp: string;
  user_type: string;
  app_version: string;
  app_type: string;
}

export interface VerifyOtpResponseDto {
  mobile: string;
  token?: string;
}

export interface AuthState {
  mobile: string | null;
  isOtpSent: boolean;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  token: string | null;
  loading: boolean;
  error: string | null;
}
