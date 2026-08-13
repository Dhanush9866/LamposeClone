import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { CategoryInfo } from '../types/property';
import COLORS from '../constants/colors';
import { RADIUS, SHADOWS, SPACING } from '../constants/theme';
import { Home, Building2, DoorClosed, Bed, ChevronRight } from 'lucide-react-native';

interface CategoryCardProps {
  category: CategoryInfo;
  onPress: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress }) => {
  const renderIcon = () => {
    switch (category.id) {
      case 'PG':
        return <Home size={22} color="#FFFFFF" />;
      case 'Hostel':
        return <Building2 size={22} color="#FFFFFF" />;
      case 'Bachelor Room':
        return <DoorClosed size={22} color="#FFFFFF" />;
      case 'Dormitory':
        return <Bed size={22} color="#FFFFFF" />;
      default:
        return <Home size={22} color="#FFFFFF" />;
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.88}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
        <View style={[styles.iconBadge, { backgroundColor: category.bgGradient[0] }]}>
          {renderIcon()}
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{category.title}</Text>
          <ChevronRight size={18} color={COLORS.textMuted} />
        </View>

        <Text style={styles.subtitle}>{category.subtitle}</Text>

        <View style={styles.optionsContainer}>
          {category.options.map((opt, idx) => (
            <View key={idx} style={styles.optionPill}>
              <Text style={styles.optionText}>{opt}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  imageContainer: {
    height: 120,
    width: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  iconBadge: {
    position: 'absolute',
    bottom: SPACING.sm,
    left: SPACING.md,
    width: 42,
    height: 42,
    borderRadius: RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  content: {
    padding: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: SPACING.sm,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  optionPill: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  optionText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});

export default CategoryCard;
