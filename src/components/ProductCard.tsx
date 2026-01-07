import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Product } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Typography } from '../constants/Typography';
import { Card } from './Card';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const { colors } = useTheme();
  const { language } = useLanguage();

  return (
    <Card onPress={onPress} variant="elevated" style={styles.card}>
      <Image
        source={{ uri: product.imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text.primary }]} numberOfLines={2}>
          {product.name[language]}
        </Text>

        <Text style={[styles.description, { color: colors.text.tertiary }]} numberOfLines={2}>
          {product.description[language]}
        </Text>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: colors.accent }]}>
              {product.price.toFixed(2)} {product.currency}
            </Text>
          </View>

          {product.rating && (
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>⭐ {product.rating.toFixed(1)}</Text>
              {product.reviews && (
                <Text style={[styles.reviews, { color: colors.text.tertiary }]}>
                  ({product.reviews})
                </Text>
              )}
            </View>
          )}
        </View>

        {!product.inStock && (
          <View style={[styles.outOfStock, { backgroundColor: colors.error }]}>
            <Text style={styles.outOfStockText}>
              {language === 'fr' ? 'Rupture de stock' : 'Out of stock'}
            </Text>
          </View>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#E0E0E0',
  },
  content: {
    padding: 16,
  },
  name: {
    ...Typography.styles.h6,
    marginBottom: 8,
  },
  description: {
    ...Typography.styles.bodySmall,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    ...Typography.styles.h5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...Typography.styles.bodySmall,
    marginRight: 4,
  },
  reviews: {
    ...Typography.styles.caption,
  },
  outOfStock: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  outOfStockText: {
    ...Typography.styles.caption,
    color: '#FFFFFF',
  },
});
