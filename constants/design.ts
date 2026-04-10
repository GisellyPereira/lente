import { StyleSheet, ViewStyle, TextStyle } from 'react-native';

// ─── Colors ────────────────────────────────────────────
export const Colors = {
  // Dark surfaces (camera)
  bgDeep: '#060608',
  bgSurface: '#0F1014',
  bgGlass: 'rgba(255,255,255,0.06)',
  bgGlassBorder: 'rgba(255,255,255,0.12)',
  bgGlassDark: 'rgba(15,16,20,0.72)',

  // Light surfaces (trail, lesson)
  bgLight: '#F2F4F7',
  bgLightCard: '#FFFFFF',
  bgLightSubtle: '#F8FAFC',

  // Accent
  accent: '#5DCAA5',
  accentDark: '#3BA882',
  accentGlow: 'rgba(93,202,165,0.35)',
  accentDim: 'rgba(93,202,165,0.15)',

  // Text
  textPrimary: '#F0F4F8',
  textSecondary: 'rgba(240,244,248,0.55)',
  textMuted: 'rgba(240,244,248,0.30)',
  textDark: '#0F1014',
  textDarkSecondary: '#6B7280',
  textDarkMuted: '#9CA3AF',

  // Topic colors
  química: '#8B5CF6',
  história: '#F59E0B',
  origem: '#10B981',
  economia: '#3B82F6',

  // Streak
  streakBg: '#FEF3C7',
  streakBgEnd: '#FDE68A',
  streakText: '#92400E',
  streakAccent: '#F59E0B',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.5)',
} as const;

// ─── Shadows ───────────────────────────────────────────
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  } as ViewStyle,
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  } as ViewStyle,
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  } as ViewStyle,
  glow: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 6,
  } as ViewStyle,
  topicGlow: (color: string): ViewStyle => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  }),
};

// ─── Typography ────────────────────────────────────────
export const Typography = {
  titleXL: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  } as TextStyle,
  titleLG: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  } as TextStyle,
  titleMD: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: -0.2,
  } as TextStyle,
  body: {
    fontSize: 16,
    lineHeight: 26,
    fontWeight: '400',
  } as TextStyle,
  label: {
    fontSize: 14,
    fontWeight: '600',
  } as TextStyle,
  caption: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.3,
  } as TextStyle,
  small: {
    fontSize: 11,
    fontWeight: '500',
  } as TextStyle,
};

// ─── Radius ────────────────────────────────────────────
export const Radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 100,
} as const;

// ─── Glass ─────────────────────────────────────────────
export const Glass = StyleSheet.create({
  dark: {
    backgroundColor: Colors.bgGlassDark,
    borderWidth: 1,
    borderColor: Colors.bgGlassBorder,
  },
  light: {
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
});

// ─── Topic dark variants ───────────────────────────────
export const TopicColorsDark: Record<string, string> = {
  química: '#6D3FD0',
  história: '#D48A08',
  origem: '#0A9B6E',
  economia: '#2563EB',
};
