import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useDhikr } from '../contexts/DhikrContext';
import { Header } from '../components/Header';
import { DhikrCard } from '../components/DhikrCard';
import { Typography } from '../constants/Typography';
import { RootStackParamList, DhikrCategory } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const DhikrScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme();
  const { t } = useLanguage();
  const { dhikrs } = useDhikr();

  const [selectedCategory, setSelectedCategory] = useState<DhikrCategory | 'all'>('all');

  const categories: Array<DhikrCategory | 'all'> = [
    'all',
    'morning',
    'evening',
    'prayer',
    'general',
    'sleep',
    'travel',
  ];

  const filteredDhikrs =
    selectedCategory === 'all'
      ? dhikrs
      : dhikrs.filter((d) => d.category === selectedCategory);

  const getCategoryLabel = (category: DhikrCategory | 'all') => {
    return t(`dhikr.categories.${category}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={t('dhikr.title')} gradient />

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

      {/* Dhikr List */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {filteredDhikrs.map((dhikr) => (
          <DhikrCard
            key={dhikr.id}
            dhikr={dhikr}
            onPress={() => navigation.navigate('DhikrDetail', { dhikr })}
            showCategory={selectedCategory === 'all'}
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
  list: {
    padding: 16,
  },
});
