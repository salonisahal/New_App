export const colors = {
  primary: '#8B5E3C',
  primaryDark: '#6F4528',
  primaryLight: '#F3E7DE',
  accent: '#C49A6C',
  background: '#F6F1EC',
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
