import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../constants/colors';
import { RADIUS, SPACING } from '../constants/theme';
import { BookmarkX, SearchX, Home } from './Icons';

interface EmptyStateProps {
  type?: 'favorites' | 'search' | 'generic';
  title?: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'generic',
  title,
  subtitle,
  actionText,
  onAction,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'favorites':
        return <BookmarkX size={56} color={COLORS.primary} />;
      case 'search':
        return <SearchX size={56} color={COLORS.primary} />;
      default:
        return <Home size={56} color={COLORS.primary} />;
    }
  };

  const getDefaultTitle = () => {
    if (title) return title;
    switch (type) {
      case 'favorites':
        return 'No saved stays yet';
      case 'search':
        return 'No properties found';
      default:
        return 'No properties available';
    }
  };

  const getDefaultSubtitle = () => {
    if (subtitle) return subtitle;
    switch (type) {
      case 'favorites':
        return 'Save properties you like and find them here later.';
      case 'search':
        return 'Try adjusting your search criteria or clearing filters to see more results.';
      default:
        return 'Please check back later or modify your filter preferences.';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>{getIcon()}</View>
      <Text style={styles.title}>{getDefaultTitle()}</Text>
      <Text style={styles.subtitle}>{getDefaultSubtitle()}</Text>

      {onAction && actionText && (
        <TouchableOpacity style={styles.actionBtn} onPress={onAction} activeOpacity={0.88}>
          <Text style={styles.actionBtnText}>{actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.primaryBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs + 2,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  actionBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default EmptyState;
