import axios, {AxiosError, AxiosInstance, InternalAxiosRequestConfig} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_TIMEOUT_MS} from '../constants/endpoints';
import {STORAGE_KEYS} from '../constants/storageKeys';
import {normalizeError} from '../utils/errorHandler';
import {AppError} from '../types/api';

const httpClient: AxiosInstance = axios.create({
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

httpClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Attach auth token (if we have one) to every outgoing request.
    const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

httpClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    const appError: AppError = normalizeError(error);
    return Promise.reject(appError);
  },
);

export default httpClient;
