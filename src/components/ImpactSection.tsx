import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '../theme/colors';

const STATS = [
  { icon: '👥', number: '18,420', label: 'Subscribers Across Hyderabad', accent: '#6FCF97' },
  { icon: '📍', number: '5', label: 'Active Delivery Zones', accent: Colors.sunriseOrange },
  { icon: '♻️', number: '42.1L', label: 'Plastic Bags Eliminated', accent: '#56CCB8' },
  { icon: '🌬️', number: '21.6T', label: 'Tonnes of CO₂ Offset', accent: '#74B5E8' },
];

const TIERS = [
  {
    level: 'I',
    icon: '🌿',
    label: 'Bronze',
    sublabel: 'Eco Starter',
    months: 4,
    color: '#CD8B5A',
    bg: 'rgba(205,139,90,0.18)',
    border: 'rgba(205,139,90,0.50)',
    description: 'Plant your first seeds of eco-consciousness',
    threshold: 100,
  },
  {
    level: 'II',
    icon: '🛡️',
    label: 'Silver',
    sublabel: 'Eco Advocate',
    months: 20,
    color: '#A8B8CA',
    bg: 'rgba(168,184,202,0.18)',
    border: 'rgba(168,184,202,0.50)',
    description: 'Inspire others with your commitment to zero waste',
    threshold: 500,
  },
  {
    level: 'III',
    icon: '👑',
    label: 'Gold',
    sublabel: 'Eco Champion',
    months: 40,
    color: '#D4A44C',
    bg: 'rgba(212,164,76,0.22)',
    border: 'rgba(212,164,76,0.55)',
    description: 'Lead Hyderabad\'s green movement as an eco champion',
    threshold: 1000,
  },
];

const TARGET = 4210000;

const ImpactSection: React.FC = () => {
  const [bags, setBags] = useState(0);
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const duration = 2200;
    Animated.timing(animValue, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    }).start();

    animValue.addListener(({ value }) => {
      // ease-in-out
      const eased = value < 0.5 ? 2 * value * value : -1 + (4 - 2 * value) * value;
      setBags(Math.floor(eased * TARGET));
    });
    return () => animValue.removeAllListeners();
  }, []);

  const pct = Math.min(Math.round((bags / 5000000) * 100), 100);

  return (
    <View style={styles.section}>
      {/* Top curved transition */}
      <View style={styles.topCurve} />

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.sectionTag}>PLASTIC-FREE IMPACT</Text>
          <Text style={styles.sectionTitle}>
            Together, We're Healing{' '}
            <Text style={styles.sectionTitleAccent}>Hyderabad</Text>
          </Text>
          <Text style={styles.sectionSubtitle}>
            Every subscription is a pledge. Every delivery is a step toward a cleaner city.
          </Text>
        </View>

        {/* Live Counter */}
        <View style={styles.counterCard}>
          <Text style={styles.counterNumber}>
            {bags.toLocaleString('en-IN')}
          </Text>
          <Text style={styles.counterLabel}>
            PLASTIC BAGS SAVED BY THE AAVYA COMMUNITY
          </Text>
          {/* Progress bar */}
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${pct}%` as any }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressPct}>{pct}% reached</Text>
            <Text style={styles.progressGoal}>Goal: 50,00,000</Text>
          </View>
        </View>

        {/* Community Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, i) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statNumber, { color: stat.accent }]}>{stat.number}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Eco Membership Tiers */}
        <View style={styles.tiersHeader}>
          <Text style={styles.tiersTitle}>👑 ECO MEMBERSHIP TIERS</Text>
        </View>

        <View style={styles.tiersContainer}>
          {TIERS.map(tier => (
            <View
              key={tier.label}
              style={[
                styles.tierCard,
                { borderColor: tier.border, backgroundColor: tier.bg },
              ]}>
              {/* Icon + duration */}
              <View style={styles.tierTopRow}>
                <View style={[styles.tierIconBox, { borderColor: tier.border, backgroundColor: tier.bg }]}>
                  <Text style={styles.tierIcon}>{tier.icon}</Text>
                </View>
                <View style={[styles.tierMonthBadge, { backgroundColor: `${tier.color}22` }]}>
                  <Text style={[styles.tierMonthText, { color: tier.color }]}>~{tier.months} mo</Text>
                </View>
              </View>

              <Text style={[styles.tierLabel, { color: tier.color }]}>{tier.label}</Text>
              <Text style={styles.tierSublabel}>{tier.sublabel}</Text>
              <Text style={styles.tierDesc}>{tier.description}</Text>

              <View style={[styles.tierDivider, { backgroundColor: `${tier.color}30` }]} />

              <Text style={styles.tierThreshold}>
                Save <Text style={styles.tierThresholdNum}>{tier.threshold}+</Text> bags to unlock
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom curved transition */}
      <View style={styles.bottomCurve} />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.earthGreenDark,
    position: 'relative',
  },
  topCurve: {
    height: 32,
    backgroundColor: Colors.cream,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: -16,
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  sectionTag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.sunriseOrange,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 10,
  },
  sectionTitleAccent: {
    color: Colors.sunriseOrange,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
  counterCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
  },
  counterNumber: {
    fontSize: 44,
    fontWeight: '800',
    color: Colors.sunriseOrange,
    letterSpacing: -1,
    marginBottom: 8,
  },
  counterLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  progressBg: {
    width: '80%',
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: Colors.sunriseOrange,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  progressPct: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.sunriseOrange,
  },
  progressGoal: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  statCard: {
    width: '47%',
    borderRadius: 14,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 22,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255,255,230,0.65)',
    textAlign: 'center',
    lineHeight: 16,
  },
  tiersHeader: {
    marginBottom: 16,
  },
  tiersTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: 'rgba(255,255,230,0.65)',
    textTransform: 'uppercase',
  },
  tiersContainer: {
    gap: 12,
  },
  tierCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
  },
  tierTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  tierIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  tierIcon: {
    fontSize: 22,
  },
  tierMonthBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tierMonthText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tierLabel: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  tierSublabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: 'rgba(255,255,230,0.6)',
    marginBottom: 10,
  },
  tierDesc: {
    fontSize: 12,
    color: 'rgba(255,255,230,0.55)',
    lineHeight: 18,
    marginBottom: 14,
  },
  tierDivider: {
    height: 1,
    marginBottom: 12,
  },
  tierThreshold: {
    fontSize: 12,
    color: 'rgba(255,255,230,0.55)',
  },
  tierThresholdNum: {
    color: 'rgba(255,255,230,0.88)',
    fontWeight: '700',
  },
  bottomCurve: {
    height: 32,
    backgroundColor: Colors.creamBg,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -16,
  },
});

export default ImpactSection;
