import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import { RADIUS, SPACING } from '../constants/theme';
import { 
  Wifi, 
  Utensils, 
  Wind, 
  Car, 
  ShieldCheck, 
  Zap, 
  Shirt, 
  Tv, 
  Sparkles,
  Lock,
  Dumbbell,
  BookOpen
} from 'lucide-react-native';

interface AmenityChipProps {
  name: string;
  selected?: boolean;
  onPress?: () => void;
  size?: 'small' | 'medium';
}

export const AmenityChip: React.FC<AmenityChipProps> = ({
  name,
  selected = false,
  size = 'medium',
}) => {
  const getIcon = () => {
    const iconSize = size === 'small' ? 12 : 14;
    const color = selected ? '#FFFFFF' : COLORS.primary;

    switch (name.toLowerCase()) {
      case 'wi-fi':
      case 'wifi':
        return <Wifi size={iconSize} color={color} />;
      case 'food':
      case 'meals':
        return <Utensils size={iconSize} color={color} />;
      case 'ac':
      case 'air conditioning':
        return <Wind size={iconSize} color={color} />;
      case 'parking':
        return <Car size={iconSize} color={color} />;
      case 'cctv':
      case 'security':
        return <ShieldCheck size={iconSize} color={color} />;
      case 'power backup':
        return <Zap size={iconSize} color={color} />;
      case 'laundry':
      case 'washing machine':
        return <Shirt size={iconSize} color={color} />;
      case 'tv':
        return <Tv size={iconSize} color={color} />;
      case 'housekeeping':
        return <Sparkles size={iconSize} color={color} />;
      case 'locker':
        return <Lock size={iconSize} color={color} />;
      case 'gym':
        return <Dumbbell size={iconSize} color={color} />;
      case 'study room':
      case 'study table':
      case 'study lounge':
        return <BookOpen size={iconSize} color={color} />;
      default:
        return <Sparkles size={iconSize} color={color} />;
    }
  };

  const isSmall = size === 'small';

  return (
    <View
      style={[
        styles.chip,
        isSmall && styles.chipSmall,
        selected && styles.chipSelected,
      ]}
    >
      {getIcon()}
      <Text
        style={[
          styles.text,
          isSmall && styles.textSmall,
          selected && styles.textSelected,
        ]}
      >
        {name}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.full,
    marginRight: SPACING.xs + 2,
    marginBottom: SPACING.xs + 2,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  chipSmall: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primaryDark,
    marginLeft: 5,
  },
  textSmall: {
    fontSize: 11,
  },
  textSelected: {
    color: '#FFFFFF',
  },
});

export default AmenityChip;
