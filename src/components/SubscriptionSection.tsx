import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors, Shadows } from '../theme/colors';

type BillingCycle = 'daily' | 'monthly' | 'annual';

const PLANS = [
  {
    id: 'essential',
    name: 'Daily Essentials',
    icon: '🌿',
    description: 'Perfect for individuals & small families',
    prices: { daily: 93, monthly: 2800, annual: 28000 },
    annualSaving: 5600,
    features: [
      '3–4 seasonal vegetables daily',
      '2 leafy greens every week',
      'Pause up to 6 days/month',
      '6 AM or 7 AM delivery slot',
      'Eco-friendly jute packaging',
    ],
    badge: null,
    featured: false,
  },
  {
    id: 'family',
    name: 'Family Pack',
    icon: '👨‍👩‍👧‍👦',
    description: 'Ideal for families of 4 or more',
    prices: { daily: 140, monthly: 4200, annual: 42000 },
    annualSaving: 9600,
    features: [
      '5–6 vegetables daily',
      'Specialty & seasonal items',
      'Pause up to 10 days/month',
      '1 farm visit per quarter',
      'Priority customer support',
      'Free recipe cards weekly',
    ],
    badge: '⭐ Most Popular',
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium Organic',
    icon: '👑',
    description: 'Certified organic, full wellness experience',
    prices: { daily: 200, monthly: 6000, annual: 60000 },
    annualSaving: 12000,
    features: [
      'All-organic certified produce',
      'Nutrition consultation monthly',
      'Unlimited delivery pauses',
      'Monthly farm visits included',
      'Dedicated account manager',
      'Exclusive seasonal boxes',
      'Ayurvedic herb add-ons',
    ],
    badge: '✨ Premium',
    featured: false,
  },
];

interface SubscriptionSectionProps {
  onSelectPlan: (plan: { name: string; price: number; cycle: BillingCycle }) => void;
}

const SubscriptionSection: React.FC<SubscriptionSectionProps> = ({ onSelectPlan }) => {
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString('en-IN')}`;

  const cycleLabel =
    billing === 'daily' ? '/day' : billing === 'monthly' ? '/month' : '/year';

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTag}>🌿 SUBSCRIPTION PLANS</Text>
        <Text style={styles.sectionTitle}>
          Choose Your{' '}
          <Text style={styles.sectionTitleAccent}>Aavya Box</Text>
        </Text>
        <Text style={styles.sectionSubtitle}>
          Flexible plans that adapt to your family's needs. Pause, modify, or upgrade anytime.
        </Text>
      </View>

      {/* Billing Toggle */}
      <View style={styles.toggleContainer}>
        {(['daily', 'monthly', 'annual'] as BillingCycle[]).map(cycle => (
          <TouchableOpacity
            key={cycle}
            style={[styles.toggleBtn, billing === cycle && styles.toggleBtnActive]}
            onPress={() => setBilling(cycle)}
            activeOpacity={0.8}>
            <Text style={[styles.toggleBtnText, billing === cycle && styles.toggleBtnTextActive]}>
              {cycle.charAt(0).toUpperCase() + cycle.slice(1)}
            </Text>
            {cycle === 'annual' && (
              <Text style={styles.savingsBadge}> Save 20%</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Plan Cards */}
      <View style={styles.plansContainer}>
        {PLANS.map(plan => (
          <View
            key={plan.id}
            style={[styles.planCard, plan.featured && styles.planCardFeatured]}>
            {/* Badge */}
            {plan.badge && (
              <View style={[styles.planBadge, plan.featured ? styles.planBadgeOrange : styles.planBadgeBrown]}>
                <Text style={styles.planBadgeText}>{plan.badge}</Text>
              </View>
            )}

            {/* Icon + Name */}
            <Text style={styles.planIcon}>{plan.icon}</Text>
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.planDescription}>{plan.description}</Text>

            {/* Price */}
            <View style={styles.priceRow}>
              <Text style={styles.priceText}>
                {formatPrice(plan.prices[billing])}
              </Text>
              <Text style={styles.cycleText}>{cycleLabel}</Text>
            </View>

            {/* Annual saving */}
            {billing === 'annual' && (
              <View style={styles.savingsPill}>
                <Text style={styles.savingsPillText}>
                  🎉 Save {formatPrice(plan.annualSaving)}/year
                </Text>
              </View>
            )}

            <View style={styles.featureDivider} />

            {/* Features */}
            {plan.features.map(feature => (
              <View key={feature} style={styles.featureRow}>
                <View style={styles.checkCircle}>
                  <Text style={styles.checkMark}>✓</Text>
                </View>
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}

            {/* CTA */}
            <TouchableOpacity
              style={[styles.planCta, plan.featured ? styles.planCtaPrimary : styles.planCtaOutline]}
              onPress={() =>
                onSelectPlan({
                  name: plan.name,
                  price: plan.prices[billing],
                  cycle: billing,
                })
              }
              activeOpacity={0.85}>
              <Text style={[styles.planCtaText, plan.featured ? styles.planCtaTextPrimary : styles.planCtaTextOutline]}>
                Select {plan.name} →
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Trust note */}
      <Text style={styles.trustNote}>
        🔒 Cancel anytime · No hidden charges · 7-day trial available
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: Colors.cream,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  sectionTag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.sunriseOrangeDark,
    marginBottom: 8,
    textTransform: 'uppercase',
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
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(120,90,70,0.12)',
    borderRadius: 28,
    padding: 4,
    alignSelf: 'center',
    marginBottom: 28,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
  },
  toggleBtnActive: {
    backgroundColor: Colors.earthGreen,
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  toggleBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  toggleBtnTextActive: {
    color: Colors.cream,
  },
  savingsBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.sunriseOrangeDark,
  },
  plansContainer: {
    gap: 20,
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: Colors.creamCard,
    borderRadius: 24,
    padding: 24,
    borderWidth: 2,
    borderColor: Colors.border,
    ...Shadows.md,
    position: 'relative',
    overflow: 'hidden',
  },
  planCardFeatured: {
    borderColor: Colors.earthGreen,
    backgroundColor: '#F5FBF7',
  },
  planBadge: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  planBadgeOrange: {
    backgroundColor: Colors.sunriseOrange,
  },
  planBadgeBrown: {
    backgroundColor: Colors.deepBrown,
  },
  planBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.white,
  },
  planIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 4,
  },
  planDescription: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 8,
  },
  priceText: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.earthGreen,
    letterSpacing: -1,
  },
  cycleText: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  savingsPill: {
    backgroundColor: 'rgba(244,162,97,0.12)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
  },
  savingsPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.sunriseOrangeDark,
  },
  featureDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 10,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(45,106,79,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  checkMark: {
    fontSize: 11,
    color: Colors.earthGreen,
    fontWeight: '700',
  },
  featureText: {
    fontSize: 13,
    color: Colors.textDark,
    flex: 1,
    lineHeight: 20,
    opacity: 0.85,
  },
  planCta: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  planCtaPrimary: {
    backgroundColor: Colors.earthGreen,
    ...Shadows.md,
  },
  planCtaOutline: {
    borderWidth: 2,
    borderColor: Colors.earthGreen,
    backgroundColor: 'transparent',
  },
  planCtaText: {
    fontSize: 14,
    fontWeight: '700',
  },
  planCtaTextPrimary: {
    color: Colors.cream,
  },
  planCtaTextOutline: {
    color: Colors.earthGreen,
  },
  trustNote: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default SubscriptionSection;
