import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Property } from '../types/property';
import COLORS from '../constants/colors';
import { RADIUS, SHADOWS, SPACING } from '../constants/theme';
import AmenityChip from './AmenityChip';
import { Star, MapPin, Heart, CheckCircle2, AlertCircle } from 'lucide-react-native';

interface PropertyCardProps {
  property: Property;
  onPress: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  horizontal?: boolean;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onPress,
  isFavorite = false,
  onToggleFavorite,
  horizontal = false,
}) => {
  const getGenderTagStyles = () => {
    switch (property.gender) {
      case 'Boys':
        return { bg: COLORS.boysTagBg, text: COLORS.boysTagText, label: 'Boys Only' };
      case 'Girls':
        return { bg: COLORS.girlsTagBg, text: COLORS.girlsTagText, label: 'Girls Only' };
      default:
        return { bg: COLORS.unisexTagBg, text: COLORS.unisexTagText, label: 'Unisex' };
    }
  };

  const genderInfo = getGenderTagStyles();

  if (horizontal) {
    return (
      <TouchableOpacity
        style={styles.cardHorizontal}
        activeOpacity={0.9}
        onPress={onPress}
      >
        <Image
          source={{ uri: property.images[0] }}
          style={styles.imageHorizontal}
          resizeMode="cover"
        />
        <View style={styles.contentHorizontal}>
          <View style={styles.topRow}>
            <View style={[styles.genderTag, { backgroundColor: genderInfo.bg }]}>
              <Text style={[styles.genderText, { color: genderInfo.text }]}>{genderInfo.label}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Star size={12} color={COLORS.warning} fill={COLORS.warning} />
              <Text style={styles.ratingText}>{property.rating.toFixed(1)}</Text>
            </View>
          </View>

          <Text style={styles.name} numberOfLines={1}>
            {property.name}
          </Text>

          <View style={styles.locationRow}>
            <MapPin size={12} color={COLORS.textMuted} />
            <Text style={styles.locationText} numberOfLines={1}>
              {property.area}, {property.location}
            </Text>
          </View>

          <View style={styles.footerRow}>
            <View>
              <Text style={styles.rentPrice}>
                ₹{property.rent.toLocaleString('en-IN')}
                <Text style={styles.rentPeriod}>/month</Text>
              </Text>
              <Text style={styles.roomType}>{property.roomType}</Text>
            </View>

            {onToggleFavorite && (
              <TouchableOpacity
                style={styles.favButtonSmall}
                onPress={() => onToggleFavorite(property.id)}
                activeOpacity={0.7}
              >
                <Heart
                  size={18}
                  color={isFavorite ? COLORS.danger : COLORS.textMuted}
                  fill={isFavorite ? COLORS.danger : 'transparent'}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: property.images[0] }}
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Availability Badge */}
        <View style={styles.statusBadge}>
          {property.available ? (
            <View style={[styles.badgePill, { backgroundColor: COLORS.successBg }]}>
              <CheckCircle2 size={11} color={COLORS.success} />
              <Text style={[styles.badgeText, { color: COLORS.success }]}>Available</Text>
            </View>
          ) : (
            <View style={[styles.badgePill, { backgroundColor: COLORS.dangerBg }]}>
              <AlertCircle size={11} color={COLORS.danger} />
              <Text style={[styles.badgeText, { color: COLORS.danger }]}>Full</Text>
            </View>
          )}
        </View>

        {/* Favorite Heart Button */}
        {onToggleFavorite && (
          <TouchableOpacity
            style={styles.favButton}
            onPress={() => onToggleFavorite(property.id)}
            activeOpacity={0.7}
          >
            <Heart
              size={20}
              color={isFavorite ? COLORS.danger : COLORS.textPrimary}
              fill={isFavorite ? COLORS.danger : 'transparent'}
            />
          </TouchableOpacity>
        )}

        {/* Rating Floating Badge */}
        <View style={styles.ratingFloating}>
          <Star size={13} color={COLORS.warning} fill={COLORS.warning} />
          <Text style={styles.ratingText}>{property.rating.toFixed(1)}</Text>
          <Text style={styles.reviewCount}>({property.reviewCount})</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.tagRow}>
          <View style={[styles.genderTag, { backgroundColor: genderInfo.bg }]}>
            <Text style={[styles.genderText, { color: genderInfo.text }]}>{genderInfo.label}</Text>
          </View>
          <View style={styles.roomTypePill}>
            <Text style={styles.roomTypePillText}>{property.roomType}</Text>
          </View>
        </View>

        <Text style={styles.name} numberOfLines={1}>
          {property.name}
        </Text>

        <View style={styles.locationRow}>
          <MapPin size={13} color={COLORS.primary} />
          <Text style={styles.locationText} numberOfLines={1}>
            {property.area}, <Text style={styles.cityText}>{property.location}</Text>
          </Text>
        </View>

        {/* Amenity Chips Preview */}
        <View style={styles.amenitiesPreview}>
          {property.amenities.slice(0, 3).map((amenity, idx) => (
            <AmenityChip key={idx} name={amenity} size="small" />
          ))}
        </View>

        <View style={styles.divider} />

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.rentPrice}>
              ₹{property.rent.toLocaleString('en-IN')}
              <Text style={styles.rentPeriod}> / mo</Text>
            </Text>
          </View>

          <View style={styles.viewDetailsBtn}>
            <Text style={styles.viewDetailsText}>View Details</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  imageWrapper: {
    height: 180,
    width: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  statusBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    gap: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  favButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: '#FFFFFF',
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  ratingFloating: {
    position: 'absolute',
    bottom: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  reviewCount: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  content: {
    padding: SPACING.md,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: SPACING.xs,
  },
  genderTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  genderText: {
    fontSize: 11,
    fontWeight: '700',
  },
  roomTypePill: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  roomTypePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: 4,
  },
  locationText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  cityText: {
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  amenitiesPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.sm + 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rentPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  rentPeriod: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  viewDetailsBtn: {
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  viewDetailsText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },

  // Horizontal Card Styles
  cardHorizontal: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    width: 280,
    marginRight: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  imageHorizontal: {
    width: 100,
    height: '100%',
  },
  contentHorizontal: {
    flex: 1,
    padding: SPACING.sm + 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  roomType: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: SPACING.xs,
  },
  favButtonSmall: {
    padding: 4,
  },
});

export default PropertyCard;
