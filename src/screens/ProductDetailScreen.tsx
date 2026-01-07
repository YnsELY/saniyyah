import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Typography } from '../constants/Typography';
import { RootStackParamList } from '../types';

type ProductDetailRouteProp = RouteProp<RootStackParamList, 'ProductDetail'>;

export const ProductDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<ProductDetailRouteProp>();
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const { addToCart } = useCart();

  const product = route.params.product;
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const incrementQuantity = () => {
    if (product.quantity && quantity < product.quantity) {
      setQuantity(quantity + 1);
    } else if (!product.quantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title={t('shop.title')}
        leftIcon={<Text style={styles.backIcon}>←</Text>}
        onLeftPress={() => navigation.goBack()}
        gradient
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="cover" />

        {/* Product Info */}
        <View style={styles.infoSection}>
          <Text style={[styles.productName, { color: colors.text.primary }]}>
            {product.name[language]}
          </Text>

          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.accent }]}>
              {product.price.toFixed(2)} {product.currency}
            </Text>

            {product.rating && (
              <View style={styles.ratingContainer}>
                <Text style={styles.rating}>⭐ {product.rating.toFixed(1)}</Text>
                {product.reviews && (
                  <Text style={[styles.reviews, { color: colors.text.tertiary }]}>
                    ({product.reviews} {language === 'fr' ? 'avis' : 'reviews'})
                  </Text>
                )}
              </View>
            )}
          </View>

          {/* Stock Status */}
          <View style={styles.stockContainer}>
            <View
              style={[
                styles.stockIndicator,
                { backgroundColor: product.inStock ? colors.success : colors.error },
              ]}
            />
            <Text style={[styles.stockText, { color: colors.text.secondary }]}>
              {product.inStock ? t('shop.inStock') : t('shop.outOfStock')}
            </Text>
          </View>

          {/* Description */}
          <Card variant="outlined" style={styles.descriptionCard}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: colors.text.secondary }]}>
              {product.description[language]}
            </Text>
          </Card>

          {/* Quantity Selector */}
          {product.inStock && (
            <Card variant="outlined" style={styles.quantityCard}>
              <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
                {t('shop.quantity')}
              </Text>

              <View style={styles.quantitySelector}>
                <TouchableOpacity
                  onPress={decrementQuantity}
                  style={[styles.quantityButton, { borderColor: colors.border }]}
                >
                  <Text style={[styles.quantityButtonText, { color: colors.accent }]}>
                    −
                  </Text>
                </TouchableOpacity>

                <Text style={[styles.quantityValue, { color: colors.text.primary }]}>
                  {quantity}
                </Text>

                <TouchableOpacity
                  onPress={incrementQuantity}
                  style={[styles.quantityButton, { borderColor: colors.border }]}
                >
                  <Text style={[styles.quantityButtonText, { color: colors.accent }]}>
                    +
                  </Text>
                </TouchableOpacity>
              </View>

              {product.quantity && (
                <Text style={[styles.availableText, { color: colors.text.tertiary }]}>
                  {product.quantity} {language === 'fr' ? 'disponibles' : 'available'}
                </Text>
              )}
            </Card>
          )}
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      {product.inStock && (
        <View style={[styles.footer, { backgroundColor: colors.background }]}>
          <Button
            title={addedToCart ? '✓ ' + (language === 'fr' ? 'Ajouté' : 'Added') : t('shop.addToCart')}
            onPress={handleAddToCart}
            variant={addedToCart ? 'secondary' : 'primary'}
            size="large"
            style={styles.addButton}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#E0E0E0',
  },
  infoSection: {
    padding: 16,
  },
  productName: {
    ...Typography.styles.h3,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  price: {
    ...Typography.styles.h4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...Typography.styles.body,
    marginRight: 4,
  },
  reviews: {
    ...Typography.styles.bodySmall,
  },
  stockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stockIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  stockText: {
    ...Typography.styles.bodySmall,
  },
  descriptionCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    ...Typography.styles.h6,
    marginBottom: 12,
  },
  description: {
    ...Typography.styles.body,
    lineHeight: 24,
  },
  quantityCard: {
    marginBottom: 16,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  quantityButtonText: {
    fontSize: 24,
  },
  quantityValue: {
    ...Typography.styles.h4,
    minWidth: 40,
    textAlign: 'center',
  },
  availableText: {
    ...Typography.styles.caption,
    textAlign: 'center',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  addButton: {
    width: '100%',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
});
