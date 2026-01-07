import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Font from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  Merriweather_400Regular,
  Merriweather_700Bold,
} from '@expo-google-fonts/merriweather';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

// Providers
import { ThemeProvider } from './src/contexts/ThemeContext';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { DhikrProvider } from './src/contexts/DhikrContext';
import { CartProvider } from './src/contexts/CartContext';

// Navigation
import { MainNavigator } from './src/navigation/MainNavigator';

// Notification setup
import { requestNotificationPermissions } from './src/utils/notifications';

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    loadFonts();
    setupNotifications();
  }, []);

  const loadFonts = async () => {
    try {
      await Font.loadAsync({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
        Merriweather_400Regular,
        Merriweather_700Bold,
      });
      setFontsLoaded(true);
    } catch (error) {
      console.error('Error loading fonts:', error);
    }
  };

  const setupNotifications = async () => {
    await requestNotificationPermissions();
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#006400" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <DhikrProvider>
            <CartProvider>
              <NavigationContainer>
                <MainNavigator />
                <StatusBar style="auto" />
              </NavigationContainer>
            </CartProvider>
          </DhikrProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
