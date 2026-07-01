import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../../../hooks/redux';
// import {verifyOtp, resetAuthError, loginUser} from '../authSlice';
import {RootStackParamList} from '../../../types/navigation';
import {notify} from '../../../utils/notify';
import {STRINGS} from '../../../constants/strings';
import { loginUser, resetAuthError, verifyOtp } from '../authSlice';

type OtpNavProp = NativeStackNavigationProp<RootStackParamList, 'OtpVerification'>;

export function useOtpVerification(mobile: string) {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<OtpNavProp>();
  const {loading, error} = useAppSelector(state => state.auth);

  const submitOtp = useCallback(
    async (otp: string) => {
      dispatch(resetAuthError());
      const result = await dispatch(verifyOtp({mobile, otp}));

      if (verifyOtp.fulfilled.match(result)) {
        notify.success(STRINGS.OTP_VERIFY_SUCCESS);
        navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
      } else {
        const message = result.payload?.message ?? STRINGS.GENERIC_ERROR;
        notify.error(message);
      }
    },
    [dispatch, navigation, mobile],
  );

  const resendOtp = useCallback(async () => {
    const result = await dispatch(loginUser(mobile));
    if (loginUser.fulfilled.match(result)) {
      notify.success('OTP resent successfully.');
    } else {
      notify.error(result.payload?.message ?? STRINGS.GENERIC_ERROR);
    }
  }, [dispatch, mobile]);

  return {loading, error, submitOtp, resendOtp};
}
