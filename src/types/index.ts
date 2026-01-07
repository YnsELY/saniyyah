/**
 * Type definitions for the Islamic app
 */

export type ColorTheme = 'light' | 'dark';
export type Language = 'fr' | 'en';

// Dhikr & Dua Types
export type DhikrCategory = 'morning' | 'evening' | 'prayer' | 'general' | 'sleep' | 'travel';

export interface Dhikr {
  id: string;
  category: DhikrCategory;
  titleArabic: string;
  titleTransliteration: string;
  titleTranslation: {
    fr: string;
    en: string;
  };
  textArabic: string;
  textTransliteration: string;
  textTranslation: {
    fr: string;
    en: string;
  };
  benefits?: {
    fr: string;
    en: string;
  };
  repetitions?: number;
  source?: string;
  audioUrl?: string;
  scheduledTimes?: ScheduledTime[];
  isCompleted?: boolean;
  lastCompletedDate?: string;
}

export interface ScheduledTime {
  hour: number;
  minute: number;
  enabled: boolean;
}

// Product Types
export interface Product {
  id: string;
  name: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
  price: number;
  currency: string;
  imageUrl: string;
  images?: string[];
  category: ProductCategory;
  inStock: boolean;
  quantity?: number;
  rating?: number;
  reviews?: number;
}

export type ProductCategory = 'musc' | 'books' | 'prayer-items' | 'clothing' | 'other';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
}

// Notification Types
export interface NotificationSchedule {
  dhikrId: string;
  time: ScheduledTime;
  notificationId?: string;
}

// Settings Types
export interface AppSettings {
  theme: ColorTheme;
  language: Language;
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
}

// Navigation Types
export type RootStackParamList = {
  MainTabs: undefined;
  DhikrDetail: { dhikr: Dhikr };
  ProductDetail: { product: Product };
};

export type MainTabParamList = {
  Home: undefined;
  Dhikr: undefined;
  Shop: undefined;
  Settings: undefined;
};

// Context Types
export interface ThemeContextType {
  theme: ColorTheme;
  toggleTheme: () => void;
  colors: any;
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export interface DhikrContextType {
  dhikrs: Dhikr[];
  completeDhikr: (id: string) => void;
  resetDhikr: (id: string) => void;
  updateDhikrSchedule: (id: string, times: ScheduledTime[]) => void;
}

export interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}
