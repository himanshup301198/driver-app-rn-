export const translations = {
  english: {
    login: {
      title: 'Welcome Driver',
      subtitle: 'Enter your mobile number to continue',
      mobileLabel: 'Mobile Number',
      mobilePlaceholder: 'Enter 10-digit mobile number',
      sendOtp: 'Send OTP',
    },
    otp: {
      headerTitle: 'Verify OTP',
      title: 'Verify OTP',
      subtitlePrefix: 'A 4-digit OTP has been sent to',
      verifyButton: 'Verify OTP',
      resendPrompt: "Didn't receive OTP? ",
      resendLink: 'Resend OTP',
      incompleteError: 'Please enter all 4 digits of OTP.',
    },
    dashboard: {
      heading: 'Dashboard',
      welcome: 'Welcome back!',
      currentLanguageLabel: 'Current language:',
      logout: 'Logout',
    },
  },
  hindi: {
    login: {
      title: 'स्वागत है ड्राइवर',
      subtitle: 'जारी रखने के लिए अपना मोबाइल नंबर दर्ज करें',
      mobileLabel: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
      sendOtp: 'OTP भेजें',
    },
    otp: {
      headerTitle: 'OTP सत्यापित करें',
      title: 'OTP सत्यापित करें',
      subtitlePrefix: 'एक 4 अंकों का OTP भेजा गया है',
      verifyButton: 'OTP सत्यापित करें',
      resendPrompt: 'OTP प्राप्त नहीं हुआ? ',
      resendLink: 'OTP पुनः भेजें',
      incompleteError: 'कृपया सभी 4 अंकों का OTP दर्ज करें।',
    },
    dashboard: {
      heading: 'डैशबोर्ड',
      welcome: 'वापसी पर स्वागत है!',
      currentLanguageLabel: 'वर्तमान भाषा:',
      logout: 'लॉगआउट',
    },
  },
} as const;

export type Translations = typeof translations.english;
