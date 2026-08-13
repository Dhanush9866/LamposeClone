import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { FilterState, Category, GenderType, LocationCity } from '../types/property';
import COLORS from '../constants/colors';
import { RADIUS, SPACING } from '../constants/theme';
import { X, RotateCcw, Check } from './Icons';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (newFilters: FilterState) => void;
  onReset: () => void;
}

const CATEGORIES_LIST: (Category | 'All')[] = ['All', 'PG', 'Hostel', 'Bachelor Room', 'Dormitory'];
const GENDERS_LIST: (GenderType | 'All')[] = ['All', 'Boys', 'Girls', 'Unisex'];
const LOCATIONS_LIST: (LocationCity | 'All')[] = ['All', 'Rajahmundry', 'Visakhapatnam', 'Vijayawada', 'Hyderabad'];
const ROOM_TYPES = ['All', 'Single Room', '2 Sharing', '3 Sharing', '4 Sharing', '6 Sharing', 'Furnished Rooms'];
const ALL_AMENITIES = ['Wi-Fi', 'Food', 'AC', 'Parking', 'CCTV', 'Power Backup', 'Laundry', 'TV', 'Housekeeping', 'Gym'];

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  filters,
  onApply,
  onReset,
}) => {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  // Sync when modal opens
  React.useEffect(() => {
    setLocalFilters(filters);
  }, [filters, visible]);

  const toggleAmenity = (amenity: string) => {
    const current = localFilters.amenities;
    if (current.includes(amenity)) {
      setLocalFilters({ ...localFilters, amenities: current.filter((a) => a !== amenity) });
    } else {
      setLocalFilters({ ...localFilters, amenities: [...current, amenity] });
    }
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleReset = () => {
    onReset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <X size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Filter Stays</Text>
          <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
            <RotateCcw size={16} color={COLORS.danger} />
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
          {/* Category Filter */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category</Text>
            <View style={styles.chipRow}>
              {CATEGORIES_LIST.map((cat) => {
                const isSelected = localFilters.category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                    onPress={() => setLocalFilters({ ...localFilters, category: cat })}
                  >
                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Gender Filter */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Gender Preference</Text>
            <View style={styles.chipRow}>
              {GENDERS_LIST.map((g) => {
                const isSelected = localFilters.gender === g;
                return (
                  <TouchableOpacity
                    key={g}
                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                    onPress={() => setLocalFilters({ ...localFilters, gender: g })}
                  >
                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                      {g === 'All' ? 'Any Gender' : g}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* City / Location */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>City Location</Text>
            <View style={styles.chipRow}>
              {LOCATIONS_LIST.map((loc) => {
                const isSelected = localFilters.location === loc;
                return (
                  <TouchableOpacity
                    key={loc}
                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                    onPress={() => setLocalFilters({ ...localFilters, location: loc })}
                  >
                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                      {loc === 'All' ? 'All Cities' : loc}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Max Rent Range */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Max Monthly Rent</Text>
              <Text style={styles.rentValueText}>Up to ₹{localFilters.maxRent.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.rentOptionsRow}>
              {[6000, 8000, 10000, 15000, 20000].map((rentVal) => {
                const isSelected = localFilters.maxRent === rentVal;
                return (
                  <TouchableOpacity
                    key={rentVal}
                    style={[styles.rentChip, isSelected && styles.rentChipActive]}
                    onPress={() => setLocalFilters({ ...localFilters, maxRent: rentVal })}
                  >
                    <Text style={[styles.rentChipText, isSelected && styles.rentChipTextActive]}>
                      ₹{(rentVal / 1000).toFixed(0)}k
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Room Type */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Room Type</Text>
            <View style={styles.chipRow}>
              {ROOM_TYPES.map((rt) => {
                const isSelected = localFilters.roomType === rt;
                return (
                  <TouchableOpacity
                    key={rt}
                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                    onPress={() => setLocalFilters({ ...localFilters, roomType: rt })}
                  >
                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                      {rt}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Amenities Filter */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.chipRow}>
              {ALL_AMENITIES.map((amenity) => {
                const isSelected = localFilters.amenities.includes(amenity);
                return (
                  <TouchableOpacity
                    key={amenity}
                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                    onPress={() => toggleAmenity(amenity)}
                  >
                    {isSelected && <Check size={14} color="#FFFFFF" style={{ marginRight: 4 }} />}
                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                      {amenity}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Min Rating */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Minimum Rating</Text>
            <View style={styles.chipRow}>
              {[0, 4.0, 4.5].map((ratingVal) => {
                const isSelected = localFilters.minRating === ratingVal;
                return (
                  <TouchableOpacity
                    key={ratingVal}
                    style={[styles.filterChip, isSelected && styles.filterChipActive]}
                    onPress={() => setLocalFilters({ ...localFilters, minRating: ratingVal })}
                  >
                    <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                      {ratingVal === 0 ? 'Any Rating' : `⭐ ${ratingVal}+`}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.applyBtn} onPress={handleApply} activeOpacity={0.88}>
            <Text style={styles.applyBtnText}>Apply Filters</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  closeBtn: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: SPACING.xs,
  },
  resetText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.danger,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm + 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  rentValueText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  rentOptionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  rentChip: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  rentChipActive: {
    backgroundColor: COLORS.primaryBg,
    borderColor: COLORS.primary,
  },
  rentChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  rentChipTextActive: {
    color: COLORS.primaryDark,
  },
  footer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.cardBg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: 'center',
  },
  applyBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default FilterModal;
