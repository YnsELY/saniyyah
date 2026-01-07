import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Typography } from '../constants/Typography';

export const SettingsScreen: React.FC = () => {
  const { colors, theme, toggleTheme, isDark } = useTheme();
  const { t, language, setLanguage } = useLanguage();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={t('settings.title')} gradient />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {t('settings.appearance')}
          </Text>

          <Card variant="outlined">
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  {t('settings.theme')}
                </Text>
                <Text style={[styles.settingDescription, { color: colors.text.secondary }]}>
                  {isDark ? t('settings.darkMode') : t('settings.lightMode')}
                </Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#D0D0D0', true: colors.accent }}
                thumbColor="#FFFFFF"
              />
            </View>
          </Card>
        </View>

        {/* Language Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {t('settings.language')}
          </Text>

          <Card variant="outlined">
            <TouchableOpacity
              style={styles.settingRow}
              onPress={() => setLanguage('fr')}
            >
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  Français
                </Text>
              </View>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: colors.accent,
                    backgroundColor: language === 'fr' ? colors.accent : 'transparent',
                  },
                ]}
              >
                {language === 'fr' && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={() => setLanguage('en')}
            >
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  English
                </Text>
              </View>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: colors.accent,
                    backgroundColor: language === 'en' ? colors.accent : 'transparent',
                  },
                ]}
              >
                {language === 'en' && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          </Card>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {t('settings.notifications')}
          </Text>

          <Card variant="outlined">
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  {t('settings.enableNotifications')}
                </Text>
                <Text style={[styles.settingDescription, { color: colors.text.secondary }]}>
                  {language === 'fr'
                    ? 'Recevoir des rappels pour les invocations'
                    : 'Receive reminders for invocations'}
                </Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: '#D0D0D0', true: colors.accent }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  {t('settings.sound')}
                </Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: '#D0D0D0', true: colors.accent }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  {t('settings.vibration')}
                </Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: '#D0D0D0', true: colors.accent }}
                thumbColor="#FFFFFF"
              />
            </View>
          </Card>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {t('settings.about')}
          </Text>

          <Card variant="outlined">
            <TouchableOpacity style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                  {t('settings.version')}
                </Text>
                <Text style={[styles.settingDescription, { color: colors.text.secondary }]}>
                  1.0.0
                </Text>
              </View>
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <TouchableOpacity style={styles.settingRow}>
              <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                {t('settings.termsOfService')}
              </Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <TouchableOpacity style={styles.settingRow}>
              <Text style={[styles.settingTitle, { color: colors.text.primary }]}>
                {t('settings.privacyPolicy')}
              </Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </Card>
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...Typography.styles.h6,
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    ...Typography.styles.body,
    marginBottom: 4,
  },
  settingDescription: {
    ...Typography.styles.bodySmall,
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  chevron: {
    fontSize: 24,
    color: '#B0B0B0',
  },
});
