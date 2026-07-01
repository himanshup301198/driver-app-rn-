import {AxiosRequestConfig} from 'axios';
import httpClient from './httpClient';
import {RawApiResponse} from '../types/api';

export const ApiClient = {
  post: async <TResponse = RawApiResponse, TBody = unknown>(
    url: string,
    body: TBody,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> => {
    const response = await httpClient.post<TResponse>(url, body, config);
    return response.data;
  },

  get: async <TResponse = RawApiResponse>(url: string, config?: AxiosRequestConfig): Promise<TResponse> => {
    const response = await httpClient.get<TResponse>(url, config);
    return response.data;
  },
};
