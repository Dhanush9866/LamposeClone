import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Image, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '../constants/colors';
import { RADIUS, SPACING } from '../constants/theme';
import { Home, Sparkles, Building2, MapPin } from '../components/Icons';

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const subtitleFadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance animations
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(subtitleFadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto navigate to Home screen after 2.5 seconds
    const timer = setTimeout(() => {
      router.replace('/(tabs)');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Animated Brand Logo Container */}
        <Animated.View
          style={[
            styles.logoWrapper,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.logoBadge}>
            <Home size={52} color="#FFFFFF" strokeWidth={2.2} />
            <View style={styles.logoSparkle}>
              <Sparkles size={18} color="#F59E0B" fill="#F59E0B" />
            </View>
          </View>

          <Text style={styles.brandTitle}>StayNest</Text>

          <Animated.View style={{ opacity: subtitleFadeAnim, alignItems: 'center' }}>
            <Text style={styles.brandSubtitle}>Find your perfect stay.</Text>
            
            <View style={styles.pillTag}>
              <MapPin size={12} color={COLORS.primary} />
              <Text style={styles.pillText}>PGs • Hostels • Rooms • Dorms</Text>
            </View>
          </Animated.View>
        </Animated.View>
      </View>

      {/* Footer Branding */}
      <View style={styles.footer}>
        <View style={styles.footerBadge}>
          <Building2 size={14} color={COLORS.textMuted} />
          <Text style={styles.footerText}>100% Verified Local Accommodations</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  logoWrapper: {
    alignItems: 'center',
  },
  logoBadge: {
    width: 110,
    height: 110,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    position: 'relative',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
  },
  logoSparkle: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFFFFF',
    padding: 3,
    borderRadius: RADIUS.full,
  },
  brandTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: -1,
    marginBottom: 6,
  },
  brandSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primaryDark,
    letterSpacing: -0.2,
    marginBottom: SPACING.lg,
  },
  pillTag: {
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
  pillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  footer: {
    paddingBottom: SPACING.xl,
  },
  footerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
});
