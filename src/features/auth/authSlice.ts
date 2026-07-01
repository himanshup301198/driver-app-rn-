import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {authRepository} from './authRepository';
import {AuthState} from '../../types/auth';
import {AppError} from '../../types/api';
import {normalizeError} from '../../utils/errorHandler';
import {STORAGE_KEYS} from '../../constants/storageKeys';

const initialState: AuthState = {
  mobile: null,
  isOtpSent: false,
  isAuthenticated: false,
  token: null,
  loading: false,
  error: null,
  hasHydrated: false,
};

export const loginUser = createAsyncThunk<{mobile: string}, string, {rejectValue: AppError}>(
  'auth/login',
  async (mobile, {rejectWithValue}) => {
    try {
      const result = await authRepository.login(mobile);
      return result;
    } catch (error) {
      return rejectWithValue(normalizeError(error));
    }
  },
);

export const verifyOtp = createAsyncThunk<
  {mobile: string; token?: string},
  {mobile: string; otp: string},
  {rejectValue: AppError}
>('auth/verifyOtp', async ({mobile, otp}, {rejectWithValue}) => {
  try {
    const result = await authRepository.verifyOtp(mobile, otp);

    if (result.token) {
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, result.token);
      await AsyncStorage.setItem(STORAGE_KEYS.MOBILE_NUMBER, result.mobile);
    }

    return result;
  } catch (error) {
    return rejectWithValue(normalizeError(error));
  }
});

export const hydrateAuth = createAsyncThunk('auth/hydrate', async () => {
  const [token, mobile] = await Promise.all([
    AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
    AsyncStorage.getItem(STORAGE_KEYS.MOBILE_NUMBER),
  ]);

  return {token, mobile};
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    resetAuthError(state) {
      state.error = null;
    },
    logout(state) {
      state.mobile = null;
      state.isOtpSent = false;
      state.isAuthenticated = false;
      state.token = null;
      state.error = null;
      // Fire-and-forget: also clear the persisted session on logout.
      AsyncStorage.multiRemove([STORAGE_KEYS.AUTH_TOKEN, STORAGE_KEYS.MOBILE_NUMBER]);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<{mobile: string}>) => {
        state.loading = false;
        state.mobile = action.payload.mobile;
        state.isOtpSent = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message ?? 'Login failed.';
        state.isOtpSent = false;
      })
      .addCase(verifyOtp.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.mobile = action.payload.mobile;
        state.token = action.payload.token ?? null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message ?? 'OTP verification failed.';
      })
      .addCase(hydrateAuth.fulfilled, (state, action) => {
        const {token, mobile} = action.payload;
        if (token) {
          state.isAuthenticated = true;
          state.token = token;
          state.mobile = mobile;
        }
        state.hasHydrated = true;
      })
      .addCase(hydrateAuth.rejected, state => {
        // Even on failure, stop blocking the app on the splash/loader.
        state.hasHydrated = true;
      });
  },
});

export const {resetAuthError, logout} = authSlice.actions;
export default authSlice.reducer;
