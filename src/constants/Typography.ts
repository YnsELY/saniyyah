/**
 * Typography configuration for the Islamic app
 * Uses Inter for body text and Merriweather for headings
 */

export const Typography = {
  // Font Families
  fonts: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
    headingRegular: 'Merriweather_400Regular',
    headingBold: 'Merriweather_700Bold',
  },

  // Font Sizes
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    huge: 32,
    massive: 40,
  },

  // Line Heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },

  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },

  // Text Styles
  styles: {
    // Headings
    h1: {
      fontFamily: 'Merriweather_700Bold',
      fontSize: 32,
      lineHeight: 40,
      letterSpacing: 0,
    },
    h2: {
      fontFamily: 'Merriweather_700Bold',
      fontSize: 28,
      lineHeight: 36,
      letterSpacing: 0,
    },
    h3: {
      fontFamily: 'Merriweather_700Bold',
      fontSize: 24,
      lineHeight: 32,
      letterSpacing: 0,
    },
    h4: {
      fontFamily: 'Merriweather_400Regular',
      fontSize: 20,
      lineHeight: 28,
      letterSpacing: 0,
    },
    h5: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 18,
      lineHeight: 24,
      letterSpacing: 0,
    },
    h6: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0,
    },

    // Body Text
    bodyLarge: {
      fontFamily: 'Inter_400Regular',
      fontSize: 18,
      lineHeight: 28,
      letterSpacing: 0,
    },
    body: {
      fontFamily: 'Inter_400Regular',
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0,
    },
    bodySmall: {
      fontFamily: 'Inter_400Regular',
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
    },

    // Special Text
    caption: {
      fontFamily: 'Inter_400Regular',
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    button: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0.5,
    },
    label: {
      fontFamily: 'Inter_500Medium',
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
    },

    // Arabic Text (larger for readability)
    arabic: {
      fontFamily: 'Inter_400Regular',
      fontSize: 20,
      lineHeight: 32,
      letterSpacing: 0,
    },
    arabicLarge: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 24,
      lineHeight: 36,
      letterSpacing: 0,
    },
  },
};

export const loadFonts = async () => {
  // Font loading will be handled in App.tsx
  return {
    Inter_400Regular: require('@expo-google-fonts/inter').Inter_400Regular,
    Inter_500Medium: require('@expo-google-fonts/inter').Inter_500Medium,
    Inter_600SemiBold: require('@expo-google-fonts/inter').Inter_600SemiBold,
    Inter_700Bold: require('@expo-google-fonts/inter').Inter_700Bold,
    Merriweather_400Regular: require('@expo-google-fonts/merriweather').Merriweather_400Regular,
    Merriweather_700Bold: require('@expo-google-fonts/merriweather').Merriweather_700Bold,
  };
};
