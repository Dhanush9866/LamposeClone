import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import COLORS from '../../constants/colors';
import { RADIUS, SPACING } from '../../constants/theme';
import { CATEGORIES, MOCK_PROPERTIES } from '../../data/properties';
import { Property, LocationCity } from '../../types/property';
import CategoryCard from '../../components/CategoryCard';
import PropertyCard from '../../components/PropertyCard';
import SearchBar from '../../components/SearchBar';
import SectionHeader from '../../components/SectionHeader';
import { getFavorites, toggleFavorite } from '../../utils/storage';
import { MapPin, Sparkles, SlidersHorizontal, ShieldCheck } from '../../components/Icons';

const CITIES: (LocationCity | 'All')[] = ['All', 'Rajahmundry', 'Visakhapatnam', 'Vijayawada', 'Hyderabad'];

export default function HomeScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState<LocationCity | 'All'>('All');
  const [refreshing, setRefreshing] = useState(false);

  // Load favorites whenever screen gains focus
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

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  // Filter properties based on selected city
  const filteredProperties = selectedCity === 'All'
    ? MOCK_PROPERTIES
    : MOCK_PROPERTIES.filter((p) => p.location === selectedCity);

  const featuredProperties = MOCK_PROPERTIES.filter((p) => p.featured);

  const handleCategoryPress = (categoryId: string) => {
    switch (categoryId) {
      case 'PG':
        router.push('/pgs');
        break;
      case 'Hostel':
        router.push('/hostels');
        break;
      case 'Bachelor Room':
        router.push('/bachelor-rooms');
        break;
      case 'Dormitory':
        router.push('/dormitories');
        break;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <View>
              <Text style={styles.headerTitle}>Find your perfect stay</Text>
              <Text style={styles.headerSubtitle}>PGs, hostels and rooms near you</Text>
            </View>
            <View style={styles.badgeTop}>
              <Sparkles size={16} color={COLORS.primary} />
            </View>
          </View>

          {/* Search Bar Preview */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push('/(tabs)/search')}
            style={styles.searchTouchable}
          >
            <SearchBar
              value=""
              onChangeText={() => {}}
              placeholder="Search location, property or area..."
              onOpenFilter={() => router.push('/(tabs)/search')}
            />
          </TouchableOpacity>
        </View>

        {/* Location / City Selector Bar */}
        <View style={styles.citySection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cityScroll}>
            {CITIES.map((city) => {
              const isSelected = selectedCity === city;
              return (
                <TouchableOpacity
                  key={city}
                  style={[styles.cityChip, isSelected && styles.cityChipActive]}
                  onPress={() => setSelectedCity(city)}
                  activeOpacity={0.8}
                >
                  <MapPin size={13} color={isSelected ? '#FFFFFF' : COLORS.textSecondary} />
                  <Text style={[styles.cityChipText, isSelected && styles.cityChipTextActive]}>
                    {city}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Featured Properties Horizontal Scroll */}
        <View style={styles.sectionMargin}>
          <SectionHeader
            title="Featured Stays"
            subtitle="Handpicked top quality verified accommodations"
            onSeeAll={() => router.push('/(tabs)/search')}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScrollContainer}
          >
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                horizontal={true}
                isFavorite={favorites.includes(property.id)}
                onToggleFavorite={handleToggleFav}
                onPress={() => router.push(`/property/${property.id}`)}
              />
            ))}
          </ScrollView>
        </View>

        {/* 4 Primary Categories */}
        <View style={styles.sectionMargin}>
          <SectionHeader
            title="Browse by Category"
            subtitle="Choose from verified staying arrangements"
          />
          <View style={styles.categoriesContainer}>
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() => handleCategoryPress(category.id)}
              />
            ))}
          </View>
        </View>

        {/* Verified Banner */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerContent}>
            <ShieldCheck size={28} color={COLORS.primary} />
            <View style={styles.bannerTextWrapper}>
              <Text style={styles.bannerTitle}>StayNest Guarantee</Text>
              <Text style={styles.bannerSub}>
                Verified phone numbers, accurate rents & direct host contact with zero brokerage.
              </Text>
            </View>
          </View>
        </View>

        {/* Top Rated Stays List */}
        <View style={styles.sectionMargin}>
          <SectionHeader
            title={`Top Stays ${selectedCity !== 'All' ? `in ${selectedCity}` : 'Near You'}`}
            subtitle={`${filteredProperties.length} properties available`}
            onSeeAll={() => router.push('/(tabs)/search')}
          />
          <View style={styles.propertiesList}>
            {filteredProperties.slice(0, 8).map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={favorites.includes(property.id)}
                onToggleFavorite={handleToggleFav}
                onPress={() => router.push(`/property/${property.id}`)}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: SPACING.xxl,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  headerTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  badgeTop: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  searchTouchable: {
    marginTop: 4,
  },
  citySection: {
    marginBottom: SPACING.lg,
  },
  cityScroll: {
    paddingHorizontal: SPACING.lg,
    gap: 8,
  },
  cityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 3,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  cityChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  cityChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  cityChipTextActive: {
    color: '#FFFFFF',
  },
  sectionMargin: {
    marginBottom: SPACING.lg,
  },
  horizontalScrollContainer: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.md,
  },
  categoriesContainer: {
    paddingHorizontal: SPACING.lg,
  },
  bannerContainer: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.primaryBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  bannerTextWrapper: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  bannerSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  propertiesList: {
    paddingHorizontal: SPACING.lg,
  },
});
