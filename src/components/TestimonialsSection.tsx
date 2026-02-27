import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Colors, Shadows } from '../theme/colors';

const TESTIMONIALS = [
  {
    name: 'Priya Mehta',
    location: 'Gachibowli',
    rating: 5,
    text: 'I switched to Aavya 8 months ago and I genuinely cannot go back to supermarket vegetables. The spinach alone has changed my morning smoothie completely. My hemoglobin has improved — doctor confirmed!',
    plan: 'Family Pack',
    saved: '240 bags',
  },
  {
    name: 'Ramesh Babu',
    location: 'Madhapur',
    rating: 5,
    text: 'Delivery at 6:15 AM, every single day. No excuses, no delays. The vegetables are still cool from the morning mist when they arrive. This is what farm-fresh actually means.',
    plan: 'Premium Organic',
    saved: '480 bags',
  },
  {
    name: 'Kavitha Reddy',
    location: 'Kondapur',
    rating: 5,
    text: 'The farm visit we booked was magical. My kids held freshly picked tomatoes and couldn\'t believe food comes from actual soil. Aavya is not just delivering vegetables — they\'re delivering values.',
    plan: 'Daily Essentials',
    saved: '180 bags',
  },
  {
    name: 'Dr. Suresh Iyer',
    location: 'Banjara Hills',
    rating: 5,
    text: 'As a nutritionist I recommend Aavya to my patients. The 24-hour harvest-to-home cycle preserves nutrients that commercial supply chains destroy in 3–7 days of storage.',
    plan: 'Premium Organic',
    saved: '600 bags',
  },
  {
    name: 'Ananya Singh',
    location: 'Jubilee Hills',
    rating: 5,
    text: 'Zero plastic, zero stress. The jute bags are beautiful. My neighbors ask about the branding on my doorstep every morning. It\'s become a lifestyle statement honestly!',
    plan: 'Family Pack',
    saved: '350 bags',
  },
];

const METRICS = [
  { number: '98%', label: 'On-Time Delivery' },
  { number: '4.8/5', label: 'Customer Rating' },
  { number: '2%', label: 'Return Rate' },
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = TESTIMONIALS[activeIndex];

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTag}>💬 WHAT HYDERABAD SAYS</Text>
        <Text style={styles.sectionTitle}>
          Real Families,{' '}
          <Text style={styles.sectionTitleAccent}>Real Stories</Text>
        </Text>
      </View>

      {/* Metrics Bar */}
      <View style={styles.metricsRow}>
        {METRICS.map(m => (
          <View key={m.label} style={styles.metricCard}>
            <Text style={styles.metricNumber}>{m.number}</Text>
            <Text style={styles.metricLabel}>{m.label}</Text>
          </View>
        ))}
      </View>

      {/* Featured Testimonial */}
      <View style={styles.featuredCard}>
        {/* Stars */}
        <View style={styles.starsRow}>
          {Array(t.rating).fill('⭐').map((s, i) => (
            <Text key={i} style={styles.star}>{s}</Text>
          ))}
        </View>

        {/* Quote */}
        <Text style={styles.quoteText}>"{t.text}"</Text>

        {/* Author */}
        <View style={styles.authorRow}>
          <View style={styles.authorAvatar}>
            <Text style={styles.authorInitial}>{t.name[0]}</Text>
          </View>
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{t.name}</Text>
            <Text style={styles.authorMeta}>📍 {t.location} · {t.plan}</Text>
          </View>
          <View style={styles.savedBadge}>
            <Text style={styles.savedText}>♻️ {t.saved}</Text>
          </View>
        </View>
      </View>

      {/* Dot indicators */}
      <View style={styles.dotsRow}>
        {TESTIMONIALS.map((_, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => setActiveIndex(i)}
            style={[
              styles.dot,
              {
                width: i === activeIndex ? 24 : 8,
                backgroundColor:
                  i === activeIndex
                    ? Colors.earthGreen
                    : 'rgba(45,106,79,0.25)',
              },
            ]}
          />
        ))}
      </View>

      {/* Mini testimonial grid (first 3) */}
      <View style={styles.miniGrid}>
        {TESTIMONIALS.slice(0, 3).map((testimonial, i) => (
          <TouchableOpacity
            key={testimonial.name}
            style={[
              styles.miniCard,
              activeIndex === i && styles.miniCardActive,
            ]}
            onPress={() => setActiveIndex(i)}
            activeOpacity={0.85}>
            <View style={styles.miniStars}>
              {Array(testimonial.rating).fill('⭐').map((s, idx) => (
                <Text key={idx} style={styles.miniStar}>{s}</Text>
              ))}
            </View>
            <Text style={styles.miniText} numberOfLines={3}>
              "{testimonial.text}"
            </Text>
            <View style={styles.miniAuthorRow}>
              <View style={styles.miniAvatar}>
                <Text style={styles.miniInitial}>{testimonial.name[0]}</Text>
              </View>
              <View>
                <Text style={styles.miniName}>{testimonial.name}</Text>
                <Text style={styles.miniLocation}>{testimonial.location}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
  },
  sectionTitleAccent: {
    color: Colors.earthGreen,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    backgroundColor: 'rgba(45,106,79,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(45,106,79,0.15)',
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.earthGreen,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  metricLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: '600',
    textAlign: 'center',
  },
  featuredCard: {
    backgroundColor: Colors.creamCard,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.md,
    marginBottom: 16,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    marginBottom: 16,
  },
  star: {
    fontSize: 18,
  },
  quoteText: {
    fontSize: 15,
    fontStyle: 'italic',
    color: Colors.textDark,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  authorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.earthGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.cream,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 2,
  },
  authorMeta: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  savedBadge: {
    backgroundColor: 'rgba(45,106,79,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  savedText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.earthGreen,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 24,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  miniGrid: {
    gap: 12,
  },
  miniCard: {
    backgroundColor: Colors.creamCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.sm,
    opacity: 0.8,
  },
  miniCardActive: {
    borderColor: Colors.earthGreen,
    opacity: 1,
  },
  miniStars: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 8,
  },
  miniStar: {
    fontSize: 12,
  },
  miniText: {
    fontSize: 12,
    color: Colors.textDark,
    lineHeight: 18,
    marginBottom: 12,
    opacity: 0.85,
  },
  miniAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  miniAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.earthGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniInitial: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.cream,
  },
  miniName: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textDark,
  },
  miniLocation: {
    fontSize: 11,
    color: Colors.textMuted,
  },
});

export default TestimonialsSection;
