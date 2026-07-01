import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../../../hooks/redux';
import {loginUser, resetAuthError} from '../authSlice';
import {RootStackParamList} from '../../../types/navigation';
import {notify} from '../../../utils/notify';
import {STRINGS} from '../../../constants/strings';

type LoginNavProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export function useLogin() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<LoginNavProp>();
  const {loading, error} = useAppSelector(state => state.auth);

  const submitLogin = useCallback(
    async (mobile: string) => {
      dispatch(resetAuthError());
      const result = await dispatch(loginUser(mobile));

      if (loginUser.fulfilled.match(result)) {
        notify.success(STRINGS.LOGIN_SUCCESS);
        navigation.navigate('OtpVerification', {mobile});
      } else {
        const message = result.payload?.message ?? STRINGS.GENERIC_ERROR;
        notify.error(message);
      }
    },
    [dispatch, navigation],
  );

  return {loading, error, submitLogin};
}
