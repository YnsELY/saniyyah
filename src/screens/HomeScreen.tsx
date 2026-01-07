import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useDhikr } from '../contexts/DhikrContext';
import { Header } from '../components/Header';
import { DhikrCard } from '../components/DhikrCard';
import { Card } from '../components/Card';
import { Typography } from '../constants/Typography';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme();
  const { t } = useLanguage();
  const { getTodayDhikrs, getCompletedCount } = useDhikr();

  const todayDhikrs = getTodayDhikrs();
  const completedCount = getCompletedCount();
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? t('home.goodMorning') : t('home.goodEvening');

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={greeting} subtitle={new Date().toLocaleDateString()} gradient />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Card */}
        <Card variant="elevated" style={styles.statsCard}>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.accent }]}>
                {todayDhikrs.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.text.secondary }]}>
                {t('home.todayReminders')}
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.success }]}>
                {completedCount}
              </Text>
              <Text style={[styles.statLabel, { color: colors.text.secondary }]}>
                {t('home.completed')}
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: colors.warning }]}>
                {todayDhikrs.length - completedCount}
              </Text>
              <Text style={[styles.statLabel, { color: colors.text.secondary }]}>
                {t('home.pending')}
              </Text>
            </View>
          </View>
        </Card>

        {/* Today's Dhikrs */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {t('home.todayReminders')}
          </Text>

          {todayDhikrs.length > 0 ? (
            todayDhikrs.map((dhikr) => (
              <DhikrCard
                key={dhikr.id}
                dhikr={dhikr}
                onPress={() => navigation.navigate('DhikrDetail', { dhikr })}
              />
            ))
          ) : (
            <Card>
              <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
                {t('home.noReminders')}
              </Text>
            </Card>
          )}
        </View>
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
  statsCard: {
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.styles.h2,
    marginBottom: 4,
  },
  statLabel: {
    ...Typography.styles.caption,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E0E0E0',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...Typography.styles.h5,
    marginBottom: 16,
  },
  emptyText: {
    ...Typography.styles.body,
    textAlign: 'center',
    padding: 20,
  },
});
