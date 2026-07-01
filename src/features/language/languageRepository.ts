import {ApiClient} from '../../api/apiClient';
import {ENDPOINTS} from '../../constants/endpoints';
import {RawApiResponse} from '../../types/api';
import {LanguageCode, SwitchLanguageRequestDto} from '../../types/language';

export interface ILanguageRepository {
  switchLanguage(language: LanguageCode): Promise<LanguageCode>;
}

class LanguageRepository implements ILanguageRepository {
  async switchLanguage(language: LanguageCode): Promise<LanguageCode> {
    const body: SwitchLanguageRequestDto = {
      action: 'update_language',
      current_language: language,
    };

    try {
      const response = await ApiClient.post<RawApiResponse, SwitchLanguageRequestDto>(
        ENDPOINTS.SWITCH_LANGUAGE,
        body,
      );

      console.log('SWITCH LANGUAGE RESPONSE:', JSON.stringify(response, null, 2));

      const successValue = response.status ?? response.success ?? response.result;

      const isExplicitFailure =
        successValue === false ||
        successValue === 0 ||
        successValue === '0' ||
        successValue === 'false' ||
        (typeof successValue === 'string' &&
          (successValue.toLowerCase() === 'fail' ||
            successValue.toLowerCase() === 'failed' ||
            successValue.toLowerCase() === 'error'));

      if (isExplicitFailure) {
        const message =
          (response.message as string | undefined) ??
          (response.msg as string | undefined) ??
          'Failed to update language.';
        throw {type: 'SERVER', message} as const;
      }

      return language;
    } catch (error: unknown) {
      if (
        error !== null &&
        typeof error === 'object' &&
        'type' in error
      ) {
        throw error;
      }
      console.warn('Language API failed, updating locally only:', error);
      return language;
    }
  }
}

export const languageRepository = new LanguageRepository();
