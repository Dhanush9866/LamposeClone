import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '../../constants/colors';
import { RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { MOCK_PROPERTIES } from '../../data/properties';
import AmenityChip from '../../components/AmenityChip';
import ContactModal from '../../components/ContactModal';
import EmptyState from '../../components/EmptyState';
import { getFavorites, toggleFavorite } from '../../utils/storage';
import {
  ArrowLeft,
  Heart,
  Star,
  MapPin,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Building,
  Sparkles,
} from '../../components/Icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function PropertyDetailsScreen() {
  const { id } = useLocalSearchParams();
  const propertyId = typeof id === 'string' ? id : Array.isArray(id) ? id[0] : '';
  const router = useRouter();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isFav, setIsFav] = useState(false);
  const [contactModalVisible, setContactModalVisible] = useState(false);

  const property = MOCK_PROPERTIES.find((p) => p.id === propertyId);

  useEffect(() => {
    if (property) {
      checkFavoriteStatus();
    }
  }, [id, property]);

  const checkFavoriteStatus = async () => {
    const favs = await getFavorites();
    if (property) {
      setIsFav(favs.includes(property.id));
    }
  };

  const handleToggleFav = async () => {
    if (!property) return;
    const { isFav: updatedState } = await toggleFavorite(property.id);
    setIsFav(updatedState);
  };

  if (!property) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerSimple}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <ArrowLeft size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>
        <EmptyState
          type="generic"
          title="Property Not Found"
          subtitle="The requested accommodation could not be located or may have been removed."
          actionText="Back to Stays"
          onAction={() => router.back()}
        />
      </SafeAreaView>
    );
  }

  const getGenderTagStyles = () => {
    switch (property.gender) {
      case 'Boys':
        return { bg: COLORS.boysTagBg, text: COLORS.boysTagText, label: 'Boys Only' };
      case 'Girls':
        return { bg: COLORS.girlsTagBg, text: COLORS.girlsTagText, label: 'Girls Only' };
      default:
        return { bg: COLORS.unisexTagBg, text: COLORS.unisexTagText, label: 'Unisex Stay' };
    }
  };

  const genderInfo = getGenderTagStyles();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Floating Action Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconBtnBlur}
          activeOpacity={0.8}
        >
          <ArrowLeft size={20} color={COLORS.textPrimary} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleToggleFav}
          style={styles.iconBtnBlur}
          activeOpacity={0.8}
        >
          <Heart
            size={20}
            color={isFav ? COLORS.danger : COLORS.textPrimary}
            fill={isFav ? COLORS.danger : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero Image Gallery Carousel */}
        <View style={styles.galleryContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const slide = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              if (slide !== activeImageIdx) setActiveImageIdx(slide);
            }}
            scrollEventThrottle={16}
          >
            {property.images.map((imgUri, idx) => (
              <Image
                key={idx}
                source={{ uri: imgUri }}
                style={styles.galleryImage}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Gallery Pagination Dots */}
          <View style={styles.paginationDots}>
            {property.images.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.dot,
                  idx === activeImageIdx && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Property Main Content Body */}
        <View style={styles.body}>
          {/* Header Status & Tags */}
          <View style={styles.tagsRow}>
            <View style={[styles.genderTag, { backgroundColor: genderInfo.bg }]}>
              <Text style={[styles.genderText, { color: genderInfo.text }]}>{genderInfo.label}</Text>
            </View>

            <View style={styles.roomTypePill}>
              <Text style={styles.roomTypePillText}>{property.roomType}</Text>
            </View>

            {property.available ? (
              <View style={[styles.statusPill, { backgroundColor: COLORS.successBg }]}>
                <CheckCircle2 size={12} color={COLORS.success} />
                <Text style={[styles.statusPillText, { color: COLORS.success }]}>Available Now</Text>
              </View>
            ) : (
              <View style={[styles.statusPill, { backgroundColor: COLORS.dangerBg }]}>
                <AlertCircle size={12} color={COLORS.danger} />
                <Text style={[styles.statusPillText, { color: COLORS.danger }]}>Full</Text>
              </View>
            )}
          </View>

          {/* Property Name */}
          <Text style={styles.propertyName}>{property.name}</Text>

          {/* Location & Rating Header Row */}
          <View style={styles.locationRatingRow}>
            <View style={styles.locationGroup}>
              <MapPin size={16} color={COLORS.primary} />
              <Text style={styles.locationText}>
                {property.area}, <Text style={styles.cityText}>{property.location}</Text>
              </Text>
            </View>

            <View style={styles.ratingBadge}>
              <Star size={14} color={COLORS.warning} fill={COLORS.warning} />
              <Text style={styles.ratingText}>{property.rating.toFixed(1)}</Text>
              <Text style={styles.reviewCount}>({property.reviewCount} reviews)</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Pricing Highlight Box */}
          <View style={styles.priceBox}>
            <View>
              <Text style={styles.priceLabel}>Monthly Rent</Text>
              <Text style={styles.priceValue}>
                ₹{property.rent.toLocaleString('en-IN')}
                <Text style={styles.pricePeriod}> / month</Text>
              </Text>
            </View>
            <View style={styles.depositNote}>
              <Text style={styles.depositText}>Zero Brokerage</Text>
              <Text style={styles.depositSub}>Direct Owner Contact</Text>
            </View>
          </View>

          {/* Description Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About this Stay</Text>
            <Text style={styles.descriptionText}>{property.description}</Text>
          </View>

          {/* Amenities Grid */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Amenities & Facilities</Text>
            <View style={styles.amenitiesGrid}>
              {property.amenities.map((amenity, idx) => (
                <AmenityChip key={idx} name={amenity} size="medium" />
              ))}
            </View>
          </View>

          {/* Property Highlights */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Stay Highlights</Text>
            <View style={styles.highlightsContainer}>
              <View style={styles.highlightItem}>
                <ShieldCheck size={18} color={COLORS.primary} />
                <Text style={styles.highlightText}>Verified Owner & 24/7 Security Entry</Text>
              </View>
              <View style={styles.highlightItem}>
                <Sparkles size={18} color={COLORS.warning} />
                <Text style={styles.highlightText}>Daily Housekeeping & Fresh Water Supply</Text>
              </View>
              <View style={styles.highlightItem}>
                <Building size={18} color={COLORS.accent} />
                <Text style={styles.highlightText}>Walking Distance to Transit & Tech Hubs</Text>
              </View>
            </View>
          </View>

          {/* Host Card */}
          <View style={styles.hostCard}>
            <View style={styles.hostAvatar}>
              <Phone size={22} color={COLORS.primary} />
            </View>
            <View style={styles.hostInfo}>
              <Text style={styles.hostName}>Stay Host / Warden</Text>
              <Text style={styles.hostPhone}>{property.phone}</Text>
              <Text style={styles.hostTiming}>Available 8:00 AM – 9:00 PM</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Bottom Sticky CTA Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarRent}>
          <Text style={styles.bottomBarRentLabel}>Total Rent</Text>
          <Text style={styles.bottomBarRentValue}>
            ₹{property.rent.toLocaleString('en-IN')}
            <Text style={styles.bottomBarRentPeriod}>/mo</Text>
          </Text>
        </View>

        <TouchableOpacity
          style={styles.contactBtn}
          onPress={() => setContactModalVisible(true)}
          activeOpacity={0.88}
        >
          <Phone size={18} color="#FFFFFF" />
          <Text style={styles.contactBtnText}>Contact Property</Text>
        </TouchableOpacity>
      </View>

      {/* Contact Modal */}
      <ContactModal
        visible={contactModalVisible}
        onClose={() => setContactModalVisible(false)}
        property={property}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  headerSimple: {
    padding: SPACING.md,
  },
  iconBtn: {
    padding: SPACING.xs,
  },
  topBar: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.lg,
    right: SPACING.lg,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconBtnBlur: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  galleryContainer: {
    height: 280,
    width: '100%',
    position: 'relative',
  },
  galleryImage: {
    width: SCREEN_WIDTH,
    height: 280,
  },
  paginationDots: {
    position: 'absolute',
    bottom: SPACING.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  dotActive: {
    width: 20,
    backgroundColor: '#FFFFFF',
  },
  body: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: SPACING.sm,
  },
  genderTag: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 3,
    borderRadius: RADIUS.xs,
  },
  genderText: {
    fontSize: 12,
    fontWeight: '700',
  },
  roomTypePill: {
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 3,
    borderRadius: RADIUS.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  roomTypePillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 3,
    borderRadius: RADIUS.xs,
    gap: 4,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  propertyName: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
    letterSpacing: -0.4,
  },
  locationRatingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  locationGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  locationText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  cityText: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.warningBg,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
    borderRadius: RADIUS.xs,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  reviewCount: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.md,
  },
  priceBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  priceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },
  priceValue: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 2,
  },
  pricePeriod: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  depositNote: {
    alignItems: 'flex-end',
  },
  depositText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.success,
  },
  depositSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  descriptionText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  highlightsContainer: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: SPACING.sm + 2,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  highlightText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: SPACING.md,
    ...SHADOWS.small,
  },
  hostAvatar: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  hostInfo: {
    flex: 1,
  },
  hostName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  hostPhone: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  hostTiming: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.cardBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    ...SHADOWS.large,
  },
  bottomBarRent: {
    flex: 1,
  },
  bottomBarRentLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  bottomBarRentValue: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.primary,
  },
  bottomBarRentPeriod: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    gap: 8,
    ...SHADOWS.medium,
  },
  contactBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
