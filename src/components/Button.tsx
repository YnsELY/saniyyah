import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  gradient?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
  gradient = true,
}) => {
  const { colors, isDark } = useTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    };

    // Size
    switch (size) {
      case 'small':
        baseStyle.paddingVertical = 8;
        baseStyle.paddingHorizontal = 16;
        break;
      case 'large':
        baseStyle.paddingVertical = 16;
        baseStyle.paddingHorizontal = 32;
        break;
      default:
        baseStyle.paddingVertical = 12;
        baseStyle.paddingHorizontal = 24;
    }

    // Variant
    switch (variant) {
      case 'outline':
        baseStyle.borderWidth = 2;
        baseStyle.borderColor = colors.accent;
        baseStyle.backgroundColor = 'transparent';
        break;
      case 'text':
        baseStyle.backgroundColor = 'transparent';
        break;
      case 'secondary':
        baseStyle.backgroundColor = colors.accentSecondary;
        break;
      default:
        if (!gradient) {
          baseStyle.backgroundColor = colors.accent;
        }
    }

    if (disabled) {
      baseStyle.opacity = 0.5;
    }

    return baseStyle;
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      ...Typography.styles.button,
      textAlign: 'center',
    };

    switch (size) {
      case 'small':
        baseStyle.fontSize = Typography.sizes.sm;
        break;
      case 'large':
        baseStyle.fontSize = Typography.sizes.lg;
        break;
    }

    switch (variant) {
      case 'outline':
      case 'text':
        baseStyle.color = colors.accent;
        break;
      default:
        baseStyle.color = '#FFFFFF';
    }

    return baseStyle;
  };

  const content = (
    <>
      {loading && <ActivityIndicator color={getTextStyle().color} style={{ marginRight: 8 }} />}
      {icon && !loading && <>{icon}</>}
      <Text style={[getTextStyle(), textStyle]}>{title}</Text>
    </>
  );

  if (gradient && variant === 'primary' && !disabled) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={style}
      >
        <LinearGradient
          colors={isDark ? Colors.gradients.greenDark : Colors.gradients.greenLight}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[getButtonStyle()]}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[getButtonStyle(), style]}
    >
      {content}
    </TouchableOpacity>
  );
};
