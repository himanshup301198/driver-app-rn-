import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {languageRepository} from './languageRepository';
import {LanguageState, LanguageCode} from '../../types/language';
import {AppError} from '../../types/api';
import {STORAGE_KEYS} from '../../constants/storageKeys';
import { normalizeError } from '../../utils/errorHandler';

const initialState: LanguageState = {
  current: 'english',
  loading: false,
  error: null,
};

export const switchLanguage = createAsyncThunk<
  LanguageCode,
  LanguageCode,
  {rejectValue: AppError}
>('language/switch', async (language, {rejectWithValue}) => {
  try {
    const updated = await languageRepository.switchLanguage(language);
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, updated);
    return updated;
  } catch (error) {
    return rejectWithValue(normalizeError(error));
  }
});

export const hydrateLanguage = createAsyncThunk(
  'language/hydrate',
  async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return (stored as LanguageCode | null) ?? 'english';
  },
);

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    resetLanguageError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(switchLanguage.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(switchLanguage.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(switchLanguage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message ?? 'Failed to update language.';
      })
      .addCase(hydrateLanguage.fulfilled, (state, action) => {
        state.current = action.payload;
      });
  },
});

export const {resetLanguageError} = languageSlice.actions;
export default languageSlice.reducer;
