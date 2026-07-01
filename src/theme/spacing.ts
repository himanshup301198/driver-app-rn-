export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 999,
} as const;

export const typography = {
  h1: {fontSize: 28, fontWeight: '700' as const},
  h2: {fontSize: 22, fontWeight: '700' as const},
  h3: {fontSize: 18, fontWeight: '600' as const},
  body: {fontSize: 15, fontWeight: '400' as const},
  caption: {fontSize: 13, fontWeight: '400' as const},
  button: {fontSize: 16, fontWeight: '600' as const},
} as const;
