export const colors = {
  primary: '#FF7A59',
  primaryDark: '#F25C3D',
  primaryLight: '#FFE5DC',
  accent: '#4C6FFF',
  background: '#F7F8FA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E6E8EC',
  textPrimary: '#1E1F24',
  textSecondary: '#8C93A3',
  textDisabled: '#B7BCC9',
  textInverse: '#FFFFFF',
  success: '#47C48B',
  warning: '#F4B740',
  error: '#E74C3C',
  info: '#4B9CFF',
  shadowColor: '#000000',
} as const;

export type Colors = typeof colors;
