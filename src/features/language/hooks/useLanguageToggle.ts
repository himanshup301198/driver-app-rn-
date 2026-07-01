import {useCallback, useEffect} from 'react';
import {useAppDispatch, useAppSelector} from '../../../hooks/redux';
import {switchLanguage, hydrateLanguage, resetLanguageError} from '../languageSlice';
import {notify} from '../../../utils/notify';
import {STRINGS} from '../../../constants/strings';

export function useLanguageToggle() {
  const dispatch = useAppDispatch();
  const {current, loading, error} = useAppSelector(state => state.language);

  useEffect(() => {
    dispatch(hydrateLanguage());
  }, [dispatch]);

  const toggleLanguage = useCallback(async () => {
    dispatch(resetLanguageError());
    const nextLanguage = current === 'english' ? 'hindi' : 'english';
    const result = await dispatch(switchLanguage(nextLanguage));

    if (switchLanguage.fulfilled.match(result)) {
      notify.success(STRINGS.LANGUAGE_UPDATE_SUCCESS);
    } else {
      notify.error(result.payload?.message ?? STRINGS.LANGUAGE_UPDATE_FAILED);
    }
  }, [dispatch, current]);

  return {currentLanguage: current, loading, error, toggleLanguage};
}
