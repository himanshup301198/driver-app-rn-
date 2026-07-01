import {useAppSelector} from './redux';
import {translations} from '../constants/translations';

export function useTranslation() {
  const language = useAppSelector(state => state.language.current);
  return translations[language];
}
