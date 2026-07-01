export type RootStackParamList = {
  Login: undefined;
  OtpVerification: {mobile: string};
  Dashboard: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
