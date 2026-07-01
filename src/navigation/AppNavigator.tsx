import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../hooks/redux';
import {hydrateAuth} from '../features/auth/authSlice';
import {LoginScreen} from '../features/auth/screens/LoginScreen';
import {OtpVerificationScreen} from '../features/auth/screens/OtpVerificationScreen';
import {DashboardScreen} from '../features/dashboard/screens/DashboardScreen';
import {ScreenLoader} from '../components/common/ScreenLoader';
import {RootStackParamList} from '../types/navigation';
import {colors} from '../theme/index';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  const hasHydrated = useAppSelector(state => state.auth.hasHydrated);

  useEffect(() => {
    dispatch(hydrateAuth());
  }, [dispatch]);

  if (!hasHydrated) {
    return <ScreenLoader visible />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: colors.background},
          animation: 'slide_from_right',
        }}>
        {isAuthenticated ? (
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen
              name="OtpVerification"
              component={OtpVerificationScreen}
              options={{
                headerShown: true,
                title: 'Verify OTP',
                headerTintColor: colors.primary,
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
