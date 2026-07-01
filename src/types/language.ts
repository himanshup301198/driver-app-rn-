export type LanguageCode = 'english' | 'hindi';

export interface SwitchLanguageRequestDto {
  action: 'update_language';
  current_language: LanguageCode;
}

export interface LanguageState {
  current: LanguageCode;
  loading: boolean;
  error: string | null;
}
