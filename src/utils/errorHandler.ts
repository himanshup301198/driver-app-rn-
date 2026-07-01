import {AxiosError} from 'axios';
import {AppError} from '../types/api';
import {STRINGS} from '../constants/strings';

export function normalizeError(error: unknown): AppError {
  if (isAppError(error)) {
    return error;
  }

  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return {type: 'TIMEOUT', message: STRINGS.TIMEOUT_ERROR};
    }

    if (!error.response) {
      // No response received at all -> network/connectivity issue.
      return {type: 'NETWORK', message: STRINGS.NETWORK_ERROR};
    }

    const status = error.response.status;
    const serverMessage = extractServerMessage(error.response.data);

    return {
      type: 'SERVER',
      message: serverMessage ?? STRINGS.GENERIC_ERROR,
      statusCode: status,
    };
  }

  if (error instanceof Error) {
    return {type: 'UNKNOWN', message: error.message || STRINGS.GENERIC_ERROR};
  }

  return {type: 'UNKNOWN', message: STRINGS.GENERIC_ERROR};
}

function isAxiosError(error: unknown): error is AxiosError {
  return Boolean(error) && typeof error === 'object' && (error as AxiosError).isAxiosError === true;
}

function isAppError(error: unknown): error is AppError {
  return (
    Boolean(error) &&
    typeof error === 'object' &&
    'type' in (error as object) &&
    'message' in (error as object)
  );
}

function extractServerMessage(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') {
    return undefined;
  }
  const record = data as Record<string, unknown>;
  const message = record.message ?? record.msg ?? record.error;
  return typeof message === 'string' ? message : undefined;
}
