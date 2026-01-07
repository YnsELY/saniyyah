import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
}) => {
  const { colors } = useTheme();

  const cardStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
  };

  switch (variant) {
    case 'elevated':
      cardStyle.shadowColor = '#000';
      cardStyle.shadowOffset = { width: 0, height: 4 };
      cardStyle.shadowOpacity = 0.1;
      cardStyle.shadowRadius = 8;
      cardStyle.elevation = 4;
      break;
    case 'outlined':
      cardStyle.borderWidth = 1;
      cardStyle.borderColor = colors.border;
      break;
  }

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={[cardStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};
