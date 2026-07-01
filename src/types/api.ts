export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiFailure {
  success: false;
  message: string;
  code?: string | number;
}

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

/** Raw shape returned by the backend (loosely typed since it's a legacy PHP API). */
export interface RawApiResponse {
  status?: string | number | boolean;
  success?: string | number | boolean;
  message?: string;
  msg?: string;
  data?: unknown;
  [key: string]: unknown;
}

export type AppErrorType = 'NETWORK' | 'TIMEOUT' | 'SERVER' | 'VALIDATION' | 'UNKNOWN';

export interface AppError {
  type: AppErrorType;
  message: string;
  statusCode?: number;
}
