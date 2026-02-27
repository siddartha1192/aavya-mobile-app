/**
 * Aavya Farms — React Native App
 * Mobile version mirroring https://aavya-farm-project.vercel.app/
 *
 * Sections:
 *  1. NavigationHeader
 *  2. HeroSection
 *  3. WhyAavyaSection
 *  4. SubscriptionSection
 *  5. ImpactSection
 *  6. ContentSection (Articles carousel)
 *  7. TestimonialsSection
 *  8. FooterSection
 *  9. CheckoutModal (triggered by Subscribe CTA)
 */

import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import NavigationHeader from './src/components/NavigationHeader';
import HeroSection from './src/components/HeroSection';
import WhyAavyaSection from './src/components/WhyAavyaSection';
import SubscriptionSection from './src/components/SubscriptionSection';
import ImpactSection from './src/components/ImpactSection';
import ContentSection from './src/components/ContentSection';
import TestimonialsSection from './src/components/TestimonialsSection';
import FooterSection from './src/components/FooterSection';
import CheckoutModal from './src/components/CheckoutModal';
import { Colors } from './src/theme/colors';

type BillingCycle = 'daily' | 'monthly' | 'annual';

function App(): React.JSX.Element {
  const [checkoutPlan, setCheckoutPlan] = useState<{
    name: string;
    price: number;
    cycle: BillingCycle;
  } | null>(null);

  const handleSubscribeClick = () => {
    setCheckoutPlan({ name: 'Family Pack', price: 4200, cycle: 'monthly' });
  };

  const handleSelectPlan = (plan: {
    name: string;
    price: number;
    cycle: BillingCycle;
  }) => {
    setCheckoutPlan(plan);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.creamCard} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Sticky Navigation */}
        <NavigationHeader onSubscribeClick={handleSubscribeClick} />

        {/* Scrollable content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[]}
          bounces>

          <HeroSection onSubscribeClick={handleSubscribeClick} />
          <WhyAavyaSection />
          <SubscriptionSection onSelectPlan={handleSelectPlan} />
          <ImpactSection />
          <ContentSection />
          <TestimonialsSection />
          <FooterSection />

          {/* WhatsApp floating action button placeholder */}
          <View style={styles.whatsappSpacer} />
        </ScrollView>

        {/* WhatsApp Float */}
        <TouchableOpacity style={styles.whatsappBtn} activeOpacity={0.85}>
          <Text style={styles.whatsappIcon}>💬</Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Checkout Modal */}
      {checkoutPlan && (
        <CheckoutModal
          plan={checkoutPlan}
          onClose={() => setCheckoutPlan(null)}
        />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.creamCard,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.creamBg,
  },
  scrollContent: {
    flexGrow: 1,
  },
  whatsappSpacer: {
    height: 80,
  },
  whatsappBtn: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  whatsappIcon: {
    fontSize: 26,
  },
});

export default App;
