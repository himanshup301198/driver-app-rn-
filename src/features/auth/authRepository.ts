import {ApiClient} from '../../api/apiClient';
import {ENDPOINTS, APP_META} from '../../constants/endpoints';
import {LoginRequestDto, LoginResponseDto, VerifyOtpRequestDto, VerifyOtpResponseDto} from '../../types/auth';
import {RawApiResponse} from '../../types/api';
import {IAuthRepository} from './authRepository.interface';

class AuthRepository implements IAuthRepository {
  async login(mobile: string): Promise<LoginResponseDto> {
    const body: LoginRequestDto = {
      mobile,
      user_type: APP_META.USER_TYPE,
      app_version: APP_META.APP_VERSION,
      app_type: APP_META.APP_TYPE,
    };

    const response = await ApiClient.post<RawApiResponse, LoginRequestDto>(ENDPOINTS.LOGIN, body);

    // Log actual response so we can see what the PHP API returns
    console.log('LOGIN API RESPONSE:', JSON.stringify(response, null, 2));

    // Only throw if we are SURE it's a failure
    // If OTP was received on SMS, we treat it as success regardless of status field
    if (isDefiniteFailure(response)) {
      const message = response.message ?? response.msg ?? 'Login failed. Please try again.';
      throw {type: 'SERVER', message} as const;
    }

    return {mobile};
  }

  async verifyOtp(mobile: string, otp: string): Promise<VerifyOtpResponseDto> {
    const body: VerifyOtpRequestDto = {
      mobile,
      otp,
      user_type: APP_META.USER_TYPE,
      app_version: APP_META.APP_VERSION,
      app_type: APP_META.APP_TYPE,
    };

    const response = await ApiClient.post<RawApiResponse, VerifyOtpRequestDto>(
      ENDPOINTS.VERIFY_OTP,
      body,
    );

    console.log('VERIFY OTP API RESPONSE:', JSON.stringify(response, null, 2));

    if (isDefiniteFailure(response)) {
      const message = response.message ?? response.msg ?? 'OTP verification failed. Please try again.';
      throw {type: 'SERVER', message} as const;
    }

    const rawToken = (response as Record<string, unknown>).jwt;

    return {mobile, token: typeof rawToken === 'string' ? rawToken : undefined};
  }
}

function isDefiniteFailure(response: RawApiResponse): boolean {
  // Explicit failure values
  const successValue = response.status ?? response.success ?? response.result;

  const isExplicitFailure =
    successValue === false ||
    successValue === 0 ||
    successValue === '0' ||
    successValue === 'false' ||
    successValue === 'fail' ||
    successValue === 'failed' ||
    successValue === 'error' ||
    (typeof successValue === 'string' &&
      successValue.toLowerCase().includes('fail'));

  if (isExplicitFailure) {
    return true;
  }

  // If there's a clear success indicator, definitely not a failure
  const isExplicitSuccess =
    successValue === true ||
    successValue === 1 ||
    successValue === '1' ||
    successValue === 'true' ||
    successValue === 'success' ||
    successValue === 'ok' ||
    (typeof successValue === 'string' &&
      successValue.toLowerCase() === 'success');

  if (isExplicitSuccess) {
    return false;
  }

  if (successValue === undefined || successValue === null) {
    const message = (response.message ?? response.msg ?? '').toString().toLowerCase();
    const looksLikeError =
      message.includes('invalid') ||
      message.includes('error') ||
      message.includes('fail') ||
      message.includes('not found') ||
      message.includes('wrong') ||
      message.includes('incorrect') ||
      message.includes('expired');
    return looksLikeError;
  }

  // Unknown status value — don't block, let it through
  return false;
}

export const authRepository = new AuthRepository();
