import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Shadows } from '../theme/colors';

interface HeroSectionProps {
  onSubscribeClick: () => void;
}

const TRUST_BADGES = [
  { icon: '🌿', text: 'Chemical-Free' },
  { icon: '♻️', text: 'Zero Plastic' },
  { icon: '⏰', text: '6 AM Delivery' },
  { icon: '🧑‍🌾', text: 'Direct Farmer' },
];

const HeroSection: React.FC<HeroSectionProps> = ({ onSubscribeClick }) => {
  return (
    <View style={styles.container}>
      {/* Dark green background gradient simulation */}
      <View style={styles.bgOverlay} />
      <View style={styles.bgTopLayer} />

      {/* Content */}
      <View style={styles.content}>
        {/* Tagline pill */}
        <View style={styles.taglinePill}>
          <Text style={styles.taglineLeaf}>🌿</Text>
          <Text style={styles.taglineText}>FARM TO FAMILY — FRESH IN 24 HOURS</Text>
        </View>

        {/* Headline */}
        <Text style={styles.headline1}>1000 Acres of Freshness</Text>
        <Text style={styles.headline2}>Delivered Before Sunrise</Text>

        {/* Subheadline */}
        <Text style={styles.subheadline}>
          No middlemen. No plastic. No compromise.
          {'\n'}
          <Text style={styles.subheadlineDim}>Hyderabad's freshest vegetables.</Text>
        </Text>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={onSubscribeClick}
          activeOpacity={0.85}>
          <Text style={styles.ctaText}>Start Your Subscription →</Text>
        </TouchableOpacity>

        {/* Trust Badges */}
        <View style={styles.badgesRow}>
          {TRUST_BADGES.map(badge => (
            <View key={badge.text} style={styles.badge}>
              <Text style={styles.badgeIcon}>{badge.icon}</Text>
              <Text style={styles.badgeText}>{badge.text}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom wave simulation */}
      <View style={styles.bottomWave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 580,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: Colors.earthGreenDark,
  },
  bgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.earthGreenDark,
  },
  bgTopLayer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(119,73,54,0.35)',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 60,
    alignItems: 'center',
  },
  taglinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(244,162,97,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(244,162,97,0.4)',
    marginBottom: 24,
  },
  taglineLeaf: {
    fontSize: 12,
  },
  taglineText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: Colors.sunriseOrange,
  },
  headline1: {
    fontSize: 30,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 36,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
    marginBottom: 4,
  },
  headline2: {
    fontSize: 34,
    fontWeight: '800',
    color: Colors.sunriseOrange,
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 40,
    fontStyle: 'italic',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    marginBottom: 20,
  },
  subheadline: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  subheadlineDim: {
    color: 'rgba(255,255,255,0.65)',
  },
  ctaButton: {
    backgroundColor: Colors.sunriseOrange,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    marginBottom: 32,
    shadowColor: '#F4A261',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 6,
  },
  ctaText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  badgeIcon: {
    fontSize: 13,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.92)',
    letterSpacing: 0.3,
  },
  bottomWave: {
    height: 32,
    backgroundColor: Colors.creamBg,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -16,
  },
});

export default HeroSection;
