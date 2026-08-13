import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import COLORS from '../../constants/colors';
import { RADIUS, SPACING } from '../../constants/theme';
import { MOCK_PROPERTIES } from '../../data/properties';
import { Property, FilterState, Category } from '../../types/property';
import PropertyCard from '../../components/PropertyCard';
import SearchBar from '../../components/SearchBar';
import FilterModal from '../../components/FilterModal';
import EmptyState from '../../components/EmptyState';
import { getFavorites, toggleFavorite } from '../../utils/storage';
import { SlidersHorizontal, RotateCcw } from '../../components/Icons';

const INITIAL_FILTERS: FilterState = {
  category: 'All',
  gender: 'All',
  location: 'All',
  minRent: 0,
  maxRent: 20000,
  roomType: 'All',
  amenities: [],
  minRating: 0,
};

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    const favs = await getFavorites();
    setFavorites(favs);
  };

  const handleToggleFav = async (id: string) => {
    const { favorites: updated } = await toggleFavorite(id);
    setFavorites(updated);
  };

  // Calculate active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.category !== 'All') count++;
    if (filters.gender !== 'All') count++;
    if (filters.location !== 'All') count++;
    if (filters.maxRent < 20000) count++;
    if (filters.roomType !== 'All') count++;
    if (filters.amenities.length > 0) count += filters.amenities.length;
    if (filters.minRating > 0) count++;
    return count;
  };

  // Filter properties based on query & filters
  const filteredProperties = MOCK_PROPERTIES.filter((property) => {
    // 1. Text Search Query Match
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = property.name.toLowerCase().includes(q);
      const matchLocation = property.location.toLowerCase().includes(q);
      const matchArea = property.area.toLowerCase().includes(q);
      const matchCategory = property.category.toLowerCase().includes(q);
      const matchGender = property.gender.toLowerCase().includes(q);
      const matchRoomType = property.roomType.toLowerCase().includes(q);

      if (!(matchName || matchLocation || matchArea || matchCategory || matchGender || matchRoomType)) {
        return false;
      }
    }

    // 2. Category Filter
    if (filters.category !== 'All' && property.category !== filters.category) {
      return false;
    }

    // 3. Gender Filter
    if (filters.gender !== 'All' && property.gender !== filters.gender && property.gender !== 'Unisex') {
      return false;
    }

    // 4. Location Filter
    if (filters.location !== 'All' && property.location !== filters.location) {
      return false;
    }

    // 5. Rent Range
    if (property.rent > filters.maxRent) {
      return false;
    }

    // 6. Room Type Filter
    if (filters.roomType !== 'All' && !property.roomType.toLowerCase().includes(filters.roomType.toLowerCase())) {
      return false;
    }

    // 7. Rating Filter
    if (filters.minRating > 0 && property.rating < filters.minRating) {
      return false;
    }

    // 8. Amenities Multiselect Filter
    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every((a) =>
        property.amenities.map((am) => am.toLowerCase()).includes(a.toLowerCase())
      );
      if (!hasAllAmenities) return false;
    }

    return true;
  });

  const resetAll = () => {
    setSearchQuery('');
    setFilters(INITIAL_FILTERS);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Stays</Text>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onOpenFilter={() => setFilterModalVisible(true)}
          activeFilterCount={getActiveFilterCount()}
          onClear={() => setSearchQuery('')}
        />
      </View>

      {/* Category Pills Header */}
      <View style={styles.categoriesBar}>
        {(['All', 'PG', 'Hostel', 'Bachelor Room', 'Dormitory'] as (Category | 'All')[]).map((cat) => {
          const isSelected = filters.category === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catPill, isSelected && styles.catPillActive]}
              onPress={() => setFilters({ ...filters, category: cat })}
              activeOpacity={0.8}
            >
              <Text style={[styles.catPillText, isSelected && styles.catPillTextActive]}>{cat}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Results Header Info */}
      <View style={styles.resultsInfoRow}>
        <Text style={styles.resultsCount}>
          {filteredProperties.length} {filteredProperties.length === 1 ? 'Stay' : 'Stays'} Found
        </Text>
        {(getActiveFilterCount() > 0 || searchQuery.length > 0) && (
          <TouchableOpacity onPress={resetAll} style={styles.resetInline}>
            <RotateCcw size={13} color={COLORS.danger} />
            <Text style={styles.resetInlineText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Main Results List */}
      <FlatList
        data={filteredProperties}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={handleToggleFav}
            onPress={() => router.push(`/property/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            type="search"
            title="No matching properties found"
            subtitle="Try relaxing your filters or searching for another city like Rajahmundry, Visakhapatnam, Vijayawada, or Hyderabad."
            actionText="Reset Filters & Search"
            onAction={resetAll}
          />
        }
      />

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filters={filters}
        onApply={(newFilters) => setFilters(newFilters)}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  categoriesBar: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    gap: 6,
  },
  catPill: {
    paddingHorizontal: SPACING.md - 2,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  catPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  catPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  catPillTextActive: {
    color: '#FFFFFF',
  },
  resultsInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
  },
  resultsCount: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  resetInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  resetInlineText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.danger,
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
});
