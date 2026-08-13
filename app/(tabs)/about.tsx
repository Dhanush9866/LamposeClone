import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import COLORS from '../../constants/colors';
import { RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { clearFavorites } from '../../utils/storage';
import {
  Home,
  ShieldCheck,
  Zap,
  MapPin,
  Database,
  Trash2,
  HelpCircle,
  Sparkles,
  PhoneCall,
  CheckCircle2,
} from '../../components/Icons';

export default function AboutScreen() {
  const handleResetData = () => {
    Alert.alert(
      'Reset App Cache',
      'This will clear locally persisted favorite stays and reset app settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Storage',
          style: 'destructive',
          onPress: async () => {
            await clearFavorites();
            Alert.alert('Success', 'Local storage has been reset.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header Card */}
        <View style={styles.brandCard}>
          <View style={styles.logoBadge}>
            <Home size={38} color="#FFFFFF" strokeWidth={2.2} />
          </View>
          <Text style={styles.appName}>StayNest</Text>
          <Text style={styles.appTagline}>Find your perfect stay.</Text>

          <View style={styles.offlineBadge}>
            <Zap size={13} color={COLORS.primaryDark} />
            <Text style={styles.offlineBadgeText}>100% Offline Compatible • No Server Needed</Text>
          </View>
        </View>

        {/* Coverage Cities Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Coverage Cities</Text>
          <View style={styles.citiesGrid}>
            {[
              { name: 'Rajahmundry', count: '4 Stays', area: 'Danavaipeta, Morampudi' },
              { name: 'Visakhapatnam', count: '5 Stays', area: 'MVP Colony, Siripuram' },
              { name: 'Vijayawada', count: '5 Stays', area: 'Benz Circle, Patamata' },
              { name: 'Hyderabad', count: '6 Stays', area: 'Hitech City, Madhapur' },
            ].map((city, idx) => (
              <View key={idx} style={styles.cityCard}>
                <MapPin size={16} color={COLORS.primary} />
                <View>
                  <Text style={styles.cityName}>{city.name}</Text>
                  <Text style={styles.cityCount}>{city.count}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Key App Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <CheckCircle2 size={20} color={COLORS.success} />
              <View style={styles.featureTextWrapper}>
                <Text style={styles.featureTitle}>Zero Brokerage & Direct Contact</Text>
                <Text style={styles.featureDesc}>Connect directly with PG owners and hostel wardens.</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <ShieldCheck size={20} color={COLORS.primary} />
              <View style={styles.featureTextWrapper}>
                <Text style={styles.featureTitle}>Verified Accommodations</Text>
                <Text style={styles.featureDesc}>Accurate location descriptions, room types, and photos.</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Sparkles size={20} color={COLORS.warning} />
              <View style={styles.featureTextWrapper}>
                <Text style={styles.featureTitle}>Smart Multi-Filter Search</Text>
                <Text style={styles.featureDesc}>Filter by budget, Boys/Girls, amenities, and room sharing.</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Developer & Test Utilities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Utilities</Text>
          <TouchableOpacity style={styles.utilityButton} onPress={handleResetData} activeOpacity={0.8}>
            <View style={styles.utilityLeft}>
              <Trash2 size={18} color={COLORS.danger} />
              <Text style={styles.utilityText}>Clear Local AsyncStorage Cache</Text>
            </View>
            <Database size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* App Version Info */}
        <View style={styles.footer}>
          <Text style={styles.versionText}>StayNest Mobile MVP • Version 1.0.0</Text>
          <Text style={styles.copyrightText}>Designed & Built with Expo & React Native</Text>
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
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  brandCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  logoBadge: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  appTagline: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: '#CCFBF1',
    gap: 6,
  },
  offlineBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  citiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  cityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '47%',
    backgroundColor: COLORS.cardBg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: 8,
    ...SHADOWS.small,
  },
  cityName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  cityCount: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  featuresList: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    gap: SPACING.md,
    ...SHADOWS.small,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm + 2,
  },
  featureTextWrapper: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  featureDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  utilityButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  utilityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  utilityText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.danger,
  },
  footer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  copyrightText: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});
