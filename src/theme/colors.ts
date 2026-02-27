// Aavya Brand Colors — mirrors the webapp's index.css design tokens
export const Colors = {
  // Primary brand
  earthGreen: '#2D6A4F',
  earthGreenLight: '#4D8B6F',
  earthGreenDark: '#1A3D2B',
  earthGreenBg: 'rgba(45,106,79,0.08)',
  earthGreenBg2: 'rgba(45,106,79,0.12)',

  // Accent
  sunriseOrange: '#F4A261',
  sunriseOrangeDark: '#E76F51',
  sunriseOrangeBg: 'rgba(244,162,97,0.15)',

  // Backgrounds
  cream: '#FEFAE0',
  creamBg: '#FFFDF5',
  creamCard: '#FEFCF0',

  // Deep brown (for dark sections footer/earth gradient)
  deepBrown: '#774936',
  darkSection: '#1A3D2B',  // footer / earth-green-dark

  // Text
  textDark: '#3D1F11',       // hsl(18 41% 18%)
  textMuted: '#7A5C4A',      // muted-foreground
  textLight: 'rgba(255,255,255,0.85)',

  // Borders
  border: '#E8DEC8',         // hsl(52 40% 85%)
  borderLight: 'rgba(255,255,255,0.2)',

  // Whites & overlays
  white: '#FFFFFF',
  whiteAlpha12: 'rgba(255,255,255,0.12)',
  whiteAlpha6: 'rgba(255,255,255,0.06)',
};

export const Shadows = {
  sm: {
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
  orange: {
    shadowColor: '#F4A261',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
};
