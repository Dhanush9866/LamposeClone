import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import COLORS from '../constants/colors';
import { RADIUS, SPACING } from '../constants/theme';
import { MOCK_PROPERTIES } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import FilterModal from '../components/FilterModal';
import EmptyState from '../components/EmptyState';
import { getFavorites, toggleFavorite } from '../utils/storage';
import { FilterState } from '../types/property';
import { ArrowLeft, SlidersHorizontal } from '../components/Icons';

const BACHELOR_OPTIONS = ['All', 'Single Room', 'Double Sharing', 'Furnished Rooms'];

export default function BachelorRoomsScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState('All');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    category: 'Bachelor Room',
    gender: 'All',
    location: 'All',
    minRent: 0,
    maxRent: 20000,
    roomType: 'All',
    amenities: [],
    minRating: 0,
  });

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

  const bachelorProperties = MOCK_PROPERTIES.filter((p) => {
    if (p.category !== 'Bachelor Room') return false;

    if (selectedOption !== 'All') {
      const opt = selectedOption.toLowerCase();
      const rt = p.roomType.toLowerCase();
      if (opt === 'single room' && !rt.includes('single')) return false;
      if (opt === 'double sharing' && !rt.includes('double')) return false;
      if (opt === 'furnished rooms' && !rt.includes('furnished') && !rt.includes('single')) return false;
    }

    if (filters.location !== 'All' && p.location !== filters.location) return false;
    if (p.rent > filters.maxRent) return false;
    if (filters.minRating > 0 && p.rating < filters.minRating) return false;

    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTitleGroup}>
          <Text style={styles.headerTitle}>Bachelor Rooms</Text>
          <Text style={styles.headerSubtitle}>Independent single & shared bachelor flats</Text>
        </View>
        <TouchableOpacity onPress={() => setFilterModalVisible(true)} style={styles.filterBtn}>
          <SlidersHorizontal size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabsRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {BACHELOR_OPTIONS.map((opt) => {
            const isSelected = selectedOption === opt;
            return (
              <TouchableOpacity
                key={opt}
                style={[styles.tabChip, isSelected && styles.tabChipActive]}
                onPress={() => setSelectedOption(opt)}
                activeOpacity={0.8}
              >
                <Text style={[styles.tabChipText, isSelected && styles.tabChipTextActive]}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={bachelorProperties}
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
            title="No Bachelor Rooms found"
            subtitle="Try changing room sharing options or budget preferences."
            actionText="Show All Bachelor Rooms"
            onAction={() => setSelectedOption('All')}
          />
        }
      />

      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filters={filters}
        onApply={(newFilters) => setFilters(newFilters)}
        onReset={() =>
          setFilters({
            category: 'Bachelor Room',
            gender: 'All',
            location: 'All',
            minRent: 0,
            maxRent: 20000,
            roomType: 'All',
            amenities: [],
            minRating: 0,
          })
        }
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backBtn: {
    padding: SPACING.xs,
  },
  headerTitleGroup: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  filterBtn: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.primaryBg,
    borderRadius: RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  tabsRow: {
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    paddingVertical: SPACING.sm + 2,
  },
  tabsScroll: {
    paddingHorizontal: SPACING.lg,
    gap: 8,
  },
  tabChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 3,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  tabChipTextActive: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
});
