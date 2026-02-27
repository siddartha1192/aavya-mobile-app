import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Shadows } from '../theme/colors';

const STATS = [
  {
    icon: '⏱',
    number: '24 Hr',
    label: 'Harvest to Home',
    desc: 'From our fields to your doorstep in under 24 hours — nutrients intact, freshness guaranteed.',
    accent: Colors.earthGreen,
    accentBg: 'rgba(45,106,79,0.12)',
  },
  {
    icon: '♻️',
    number: '300+',
    label: 'Plastic Bags Saved',
    desc: 'Every Aavya customer prevents 300+ single-use plastic bags from reaching landfills annually.',
    accent: Colors.sunriseOrangeDark,
    accentBg: 'rgba(244,162,97,0.15)',
  },
  {
    icon: '🌾',
    number: '1,000',
    label: 'Acres of Farmland',
    desc: '1000 acres of our own certified farmland — no outsourcing, no unknown sources, ever.',
    accent: Colors.earthGreen,
    accentBg: 'rgba(45,106,79,0.12)',
  },
  {
    icon: '🛡️',
    number: 'Zero',
    label: 'Chemical Additives',
    desc: 'No pesticides, no artificial ripeners, no preservatives. Just pure, natural vegetables.',
    accent: Colors.sunriseOrangeDark,
    accentBg: 'rgba(244,162,97,0.15)',
  },
  {
    icon: '💰',
    number: '₹0',
    label: 'Middlemen Markup',
    desc: 'Direct farm-to-home pricing. What you pay goes to the farmer, not a chain of traders.',
    accent: Colors.earthGreen,
    accentBg: 'rgba(45,106,79,0.12)',
  },
  {
    icon: '📍',
    number: 'Open',
    label: 'Visit Our Farm',
    desc: 'Our farm is open to you. Come see exactly how your food is grown — transparency is our promise.',
    accent: Colors.sunriseOrangeDark,
    accentBg: 'rgba(244,162,97,0.15)',
  },
];

const WhyAavyaSection: React.FC = () => {
  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTag}>WHY CHOOSE AAVYA</Text>
        <Text style={styles.sectionTitle}>
          Nature's Daily Gift,{' '}
          <Text style={styles.sectionTitleAccent}>Backed by Numbers</Text>
        </Text>
        <Text style={styles.sectionSubtitle}>
          Every box you receive is a vote for cleaner soil, healthier families, and a better Hyderabad.
        </Text>
      </View>

      {/* Stats Grid */}
      <View style={styles.grid}>
        {STATS.map((stat, i) => (
          <View key={stat.label} style={styles.statCard}>
            <View style={[styles.iconBox, { backgroundColor: stat.accentBg }]}>
              <Text style={styles.iconText}>{stat.icon}</Text>
            </View>
            <Text style={[styles.statNumber, { color: stat.accent }]}>{stat.number}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <View style={styles.divider} />
            <Text style={styles.statDesc}>{stat.desc}</Text>
          </View>
        ))}
      </View>

      {/* Founder Quote */}
      <View style={styles.founderCard}>
        <Text style={styles.openQuote}>"</Text>
        <Text style={styles.founderQuote}>
          My father was paid ₹4 for tomatoes that sold for ₹60 in the market — that injustice is why Aavya exists. Every box we deliver is a promise kept to the farmer who grew it and the family who deserves it fresh.
        </Text>
        <View style={styles.founderDivider} />
        <View style={styles.founderAttribution}>
          <View style={styles.founderAvatar}>
            <Text style={styles.founderInitials}>VR</Text>
          </View>
          <View>
            <Text style={styles.founderName}>Vikram Reddy</Text>
            <Text style={styles.founderRole}>Founder & CEO · Aavya Farms, Hyderabad</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: Colors.creamBg,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  sectionTag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.sunriseOrangeDark,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.textDark,
    textAlign: 'center',
    lineHeight: 34,
    marginBottom: 10,
  },
  sectionTitleAccent: {
    color: Colors.earthGreen,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: '47%',
    backgroundColor: Colors.creamCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 20,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: Colors.textMuted,
    marginBottom: 8,
  },
  divider: {
    width: 28,
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 8,
  },
  statDesc: {
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 18,
  },
  founderCard: {
    borderRadius: 20,
    backgroundColor: Colors.earthGreenDark,
    padding: 24,
    paddingTop: 16,
  },
  openQuote: {
    fontSize: 60,
    lineHeight: 56,
    color: 'rgba(244,162,97,0.45)',
    fontWeight: '700',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  founderQuote: {
    fontSize: 15,
    fontStyle: 'italic',
    lineHeight: 26,
    color: '#FAF0C8',
    marginBottom: 20,
  },
  founderDivider: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(244,162,97,0.5)',
    marginBottom: 16,
  },
  founderAttribution: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  founderAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(244,162,97,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(244,162,97,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  founderInitials: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.sunriseOrange,
    letterSpacing: 0.5,
  },
  founderName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FAF8E8',
    marginBottom: 2,
  },
  founderRole: {
    fontSize: 10,
    color: 'rgba(244,162,97,0.8)',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});

export default WhyAavyaSection;
