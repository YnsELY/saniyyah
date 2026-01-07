import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { Typography } from '../constants/Typography';
import { RootStackParamList, ProductCategory } from '../types';
import { productsData } from '../data/productsData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const ShopScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme();
  const { t } = useLanguage();
  const { getItemCount } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');

  const categories: Array<ProductCategory | 'all'> = [
    'all',
    'musc',
    'books',
    'prayer-items',
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? productsData
      : productsData.filter((p) => p.category === selectedCategory);

  const getCategoryLabel = (category: ProductCategory | 'all') => {
    if (category === 'all') return t('shop.categories.all');
    if (category === 'prayer-items') return t('shop.categories.prayerItems');
    return t(`shop.categories.${category}`);
  };

  const cartItemCount = getItemCount();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title={t('shop.title')}
        rightIcon={
          <View style={styles.cartIconContainer}>
            <Text style={styles.cartIcon}>🛒</Text>
            {cartItemCount > 0 && (
              <View style={[styles.badge, { backgroundColor: colors.error }]}>
                <Text style={styles.badgeText}>{cartItemCount}</Text>
              </View>
            )}
          </View>
        }
        onRightPress={() => {
          // Navigate to cart (implement later)
          console.log('Cart pressed');
        }}
        gradient
      />

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryChip,
              {
                backgroundColor:
                  selectedCategory === category ? colors.accent : colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color:
                    selectedCategory === category
                      ? '#FFFFFF'
                      : colors.text.primary,
                },
              ]}
            >
              {getCategoryLabel(category)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products Grid */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.grid}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={() => navigation.navigate('ProductDetail', { product })}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoriesContainer: {
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  categoriesContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  categoryText: {
    ...Typography.styles.label,
  },
  content: {
    flex: 1,
  },
  grid: {
    padding: 16,
  },
  cartIconContainer: {
    position: 'relative',
  },
  cartIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
  },
});
