import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useDhikr } from '../contexts/DhikrContext';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Typography } from '../constants/Typography';
import { RootStackParamList } from '../types';

type DhikrDetailRouteProp = RouteProp<RootStackParamList, 'DhikrDetail'>;

export const DhikrDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<DhikrDetailRouteProp>();
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const { completeDhikr, resetDhikr } = useDhikr();

  const dhikr = route.params.dhikr;

  const handleToggleComplete = () => {
    if (dhikr.isCompleted) {
      resetDhikr(dhikr.id);
    } else {
      completeDhikr(dhikr.id);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title={dhikr.titleTranslation[language]}
        leftIcon={<Text style={styles.backIcon}>←</Text>}
        onLeftPress={() => navigation.goBack()}
        gradient
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Arabic Text */}
        <Card variant="elevated" style={styles.card}>
          <Text style={[styles.label, { color: colors.text.secondary }]}>
            {t('dhikr.arabic')}
          </Text>
          <Text style={[styles.arabicText, { color: colors.text.primary }]}>
            {dhikr.textArabic}
          </Text>
        </Card>

        {/* Transliteration */}
        <Card variant="elevated" style={styles.card}>
          <Text style={[styles.label, { color: colors.text.secondary }]}>
            {t('dhikr.transliteration')}
          </Text>
          <Text style={[styles.transliteration, { color: colors.text.primary }]}>
            {dhikr.textTransliteration}
          </Text>
        </Card>

        {/* Translation */}
        <Card variant="elevated" style={styles.card}>
          <Text style={[styles.label, { color: colors.text.secondary }]}>
            {t('dhikr.translation')}
          </Text>
          <Text style={[styles.translation, { color: colors.text.primary }]}>
            {dhikr.textTranslation[language]}
          </Text>
        </Card>

        {/* Benefits */}
        {dhikr.benefits && (
          <Card variant="elevated" style={styles.card}>
            <Text style={[styles.label, { color: colors.text.secondary }]}>
              {t('dhikr.benefits')}
            </Text>
            <Text style={[styles.benefits, { color: colors.success }]}>
              {dhikr.benefits[language]}
            </Text>
          </Card>
        )}

        {/* Repetitions & Source */}
        <View style={styles.row}>
          {dhikr.repetitions && (
            <Card variant="outlined" style={styles.infoCard}>
              <Text style={[styles.infoLabel, { color: colors.text.secondary }]}>
                {t('dhikr.repetitions')}
              </Text>
              <Text style={[styles.infoValue, { color: colors.accent }]}>
                {dhikr.repetitions}x
              </Text>
            </Card>
          )}

          {dhikr.source && (
            <Card variant="outlined" style={styles.infoCard}>
              <Text style={[styles.infoLabel, { color: colors.text.secondary }]}>
                {t('dhikr.source')}
              </Text>
              <Text style={[styles.infoValue, { color: colors.accentSecondary }]}>
                {dhikr.source}
              </Text>
            </Card>
          )}
        </View>

        {/* Action Button */}
        <Button
          title={
            dhikr.isCompleted ? t('dhikr.markAsUndone') : t('dhikr.markAsDone')
          }
          onPress={handleToggleComplete}
          variant={dhikr.isCompleted ? 'outline' : 'primary'}
          size="large"
          style={styles.actionButton}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  label: {
    ...Typography.styles.caption,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  arabicText: {
    ...Typography.styles.arabicLarge,
    textAlign: 'right',
    lineHeight: 40,
  },
  transliteration: {
    ...Typography.styles.body,
    fontStyle: 'italic',
    lineHeight: 28,
  },
  translation: {
    ...Typography.styles.bodyLarge,
    lineHeight: 32,
  },
  benefits: {
    ...Typography.styles.body,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoCard: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  infoLabel: {
    ...Typography.styles.caption,
    marginBottom: 4,
  },
  infoValue: {
    ...Typography.styles.h5,
  },
  actionButton: {
    marginVertical: 24,
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
});
