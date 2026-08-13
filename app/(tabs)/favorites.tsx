import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import COLORS from '../../constants/colors';
import { SPACING } from '../../constants/theme';
import { MOCK_PROPERTIES } from '../../data/properties';
import { Property } from '../../types/property';
import PropertyCard from '../../components/PropertyCard';
import EmptyState from '../../components/EmptyState';
import { getFavorites, removeFavorite, clearFavorites } from '../../utils/storage';
import { Heart, Trash2 } from '../../components/Icons';

export default function FavoritesScreen() {
  const router = useRouter();
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [favoriteProperties, setFavoriteProperties] = useState<Property[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    const ids = await getFavorites();
    setFavoriteIds(ids);
    const matched = MOCK_PROPERTIES.filter((p) => ids.includes(p.id));
    setFavoriteProperties(matched);
  };

  const handleRemoveFavorite = async (id: string) => {
    const updated = await removeFavorite(id);
    setFavoriteIds(updated);
    setFavoriteProperties(MOCK_PROPERTIES.filter((p) => updated.includes(p.id)));
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Saved Stays',
      'Are you sure you want to remove all saved properties from your favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            await clearFavorites();
            setFavoriteIds([]);
            setFavoriteProperties([]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.titleGroup}>
            <Heart size={24} color={COLORS.danger} fill={COLORS.danger} />
            <Text style={styles.title}>Saved Stays</Text>
          </View>
          {favoriteProperties.length > 0 && (
            <TouchableOpacity onPress={handleClearAll} style={styles.clearAllBtn}>
              <Trash2 size={16} color={COLORS.danger} />
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.subtitle}>
          {favoriteProperties.length} {favoriteProperties.length === 1 ? 'property' : 'properties'} saved for quick access
        </Text>
      </View>

      <FlatList
        data={favoriteProperties}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            isFavorite={true}
            onToggleFavorite={handleRemoveFavorite}
            onPress={() => router.push(`/property/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            type="favorites"
            title="No saved stays yet"
            subtitle="Save properties you like and find them here later."
            actionText="Explore Stays"
            onAction={() => router.push('/(tabs)/search')}
          />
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
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.cardBg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  clearAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: SPACING.xs,
  },
  clearAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.danger,
  },
  listContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
});
