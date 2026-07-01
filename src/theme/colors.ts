export const colors = {
  primary: '#1A56DB',
  primaryDark: '#123E9E',
  secondary: '#10B981',
  background: '#F7F9FC',
  surface: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#DC2626',
  success: '#059669',
  warning: '#D97706',
  white: '#FFFFFF',
  black: '#000000',
  disabled: '#9CA3AF',
  overlay: 'rgba(0,0,0,0.4)',
} as const;

export type AppColors = typeof colors;
