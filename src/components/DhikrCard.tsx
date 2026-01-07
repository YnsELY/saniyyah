import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Dhikr } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Typography } from '../constants/Typography';
import { Colors } from '../constants/Colors';
import { Card } from './Card';

interface DhikrCardProps {
  dhikr: Dhikr;
  onPress: () => void;
  showCategory?: boolean;
}

export const DhikrCard: React.FC<DhikrCardProps> = ({
  dhikr,
  onPress,
  showCategory = true,
}) => {
  const { colors } = useTheme();
  const { language } = useLanguage();

  const getCategoryColor = () => {
    switch (dhikr.category) {
      case 'morning':
        return Colors.notificationColors.morning;
      case 'evening':
        return Colors.notificationColors.evening;
      case 'prayer':
        return Colors.notificationColors.prayer;
      default:
        return Colors.notificationColors.general;
    }
  };

  const getCategoryLabel = () => {
    const labels = {
      morning: { fr: 'Matin', en: 'Morning' },
      evening: { fr: 'Soir', en: 'Evening' },
      prayer: { fr: 'Prière', en: 'Prayer' },
      general: { fr: 'Général', en: 'General' },
      sleep: { fr: 'Sommeil', en: 'Sleep' },
      travel: { fr: 'Voyage', en: 'Travel' },
    };
    return labels[dhikr.category][language];
  };

  return (
    <Card onPress={onPress} variant="elevated" style={styles.card}>
      <View style={styles.header}>
        {showCategory && (
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor() }]}>
            <Text style={styles.categoryText}>{getCategoryLabel()}</Text>
          </View>
        )}
        {dhikr.isCompleted && (
          <View style={[styles.completedBadge, { backgroundColor: colors.success }]}>
            <Text style={styles.completedText}>✓</Text>
          </View>
        )}
      </View>

      <Text style={[styles.arabicText, { color: colors.text.primary }]}>
        {dhikr.textArabic}
      </Text>

      <Text style={[styles.transliteration, { color: colors.text.secondary }]}>
        {dhikr.textTransliteration}
      </Text>

      <Text style={[styles.translation, { color: colors.text.tertiary }]} numberOfLines={2}>
        {dhikr.textTranslation[language]}
      </Text>

      {dhikr.repetitions && dhikr.repetitions > 1 && (
        <View style={styles.footer}>
          <Text style={[styles.repetitions, { color: colors.accent }]}>
            {dhikr.repetitions}x
          </Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    ...Typography.styles.caption,
    color: '#FFFFFF',
  },
  completedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  arabicText: {
    ...Typography.styles.arabic,
    marginBottom: 8,
    textAlign: 'right',
  },
  transliteration: {
    ...Typography.styles.bodySmall,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  translation: {
    ...Typography.styles.body,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  repetitions: {
    ...Typography.styles.label,
  },
});
