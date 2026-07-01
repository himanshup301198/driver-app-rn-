import {LoginResponseDto, VerifyOtpResponseDto} from '../../types/auth';

export interface IAuthRepository {
  login(mobile: string): Promise<LoginResponseDto>;
  verifyOtp(mobile: string, otp: string): Promise<VerifyOtpResponseDto>;
}
