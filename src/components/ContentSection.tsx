import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Colors, Shadows } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 48;

const ARTICLES = [
  {
    tag: 'Nutrition',
    title: 'Why Farm-Fresh Spinach Has 3x More Iron Than Store-Bought',
    excerpt:
      'The moment a vegetable is harvested, its nutrient clock starts ticking. Here\'s why the 24-hour window changes everything for your family\'s health.',
    author: 'Raju Goud',
    authorRole: 'Head Farmer, Aavya',
    readTime: '5 min read',
    cardBg: '#1D4835',
    accent: '#6FCF97',
  },
  {
    tag: 'Story',
    title: 'Meet Raju: The Farmer Behind Your Daily Vegetables',
    excerpt:
      '30 years of farming wisdom, calloused hands that know every soil type, and a smile that lights up at 4 AM. This is the man growing your food.',
    author: 'Aavya Editorial',
    authorRole: 'Farm Correspondent',
    readTime: '8 min read',
    cardBg: '#3D2415',
    accent: Colors.sunriseOrange,
  },
  {
    tag: 'Impact',
    title: 'How Aavya Saved 4.2 Lakh Plastic Bags in 6 Months',
    excerpt:
      'Numbers don\'t lie. Our jute-bag initiative has been Hyderabad\'s most impactful zero-waste food program. Here\'s the full data breakdown.',
    author: 'Priya Reddy',
    authorRole: 'Sustainability Lead',
    readTime: '6 min read',
    cardBg: '#3D2800',
    accent: '#F4A261',
  },
  {
    tag: 'Recipe',
    title: '5 Recipes That Use Aavya\'s Winter Box — From Telangana Kitchens',
    excerpt:
      'Palak dal, drumstick sambar, methi paratha, raw papaya curry, and a secret gongura recipe passed down from our farmer\'s grandmother.',
    author: 'Chef Lakshmi',
    authorRole: 'Aavya Recipe Partner',
    readTime: '10 min read',
    cardBg: '#3D2D00',
    accent: '#E8C56E',
  },
  {
    tag: 'Economy',
    title: 'The Hidden Cost of That ₹20 Tomato at the Supermarket',
    excerpt:
      'Plastic packaging, cold storage energy, middlemen margins, and chemical ripeners — the true cost of your supermarket tomato is shocking.',
    author: 'Dr. Anand Sharma',
    authorRole: 'Food Systems Researcher',
    readTime: '7 min read',
    cardBg: '#3D1500',
    accent: '#E87B62',
  },
  {
    tag: 'Ayurveda',
    title: 'Ayurvedic Vegetables in Your Daily Aavya Box — A Guide',
    excerpt:
      'Methi for digestion, drumstick for immunity, bitter gourd for sugar balance — your Aavya box is already an Ayurvedic pharmacy.',
    author: 'Dr. Meenakshi',
    authorRole: 'Nutritionist Partner',
    readTime: '9 min read',
    cardBg: '#1A3B28',
    accent: '#6DBFA0',
  },
];

const ContentSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % ARTICLES.length;
      setCurrentIndex(nextIndex);
      scrollRef.current?.scrollTo({ x: nextIndex * (CARD_WIDTH + 16), animated: true });
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleScroll = (e: any) => {
    const offset = e.nativeEvent.contentOffset.x;
    const index = Math.round(offset / (CARD_WIDTH + 16));
    setCurrentIndex(index);
  };

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTag}>STORIES & KNOWLEDGE</Text>
        <Text style={styles.sectionTitle}>
          From Our Farm,{' '}
          <Text style={styles.sectionTitleAccent}>For Your Life</Text>
        </Text>
        <Text style={styles.sectionSubtitle}>
          Real stories from the field, science-backed nutrition, and recipes from Telangana's best home kitchens.
        </Text>
      </View>

      {/* Article Carousel */}
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled={false}
        snapToInterval={CARD_WIDTH + 16}
        decelerationRate="fast"
        contentContainerStyle={styles.carouselContent}
        onMomentumScrollEnd={handleScroll}>
        {ARTICLES.map((article, i) => (
          <View key={article.title} style={[styles.articleCard, { width: CARD_WIDTH }]}>
            {/* Colored header with tag */}
            <View style={[styles.cardHeader, { backgroundColor: article.cardBg }]}>
              {/* Decorative pattern */}
              <View style={[styles.cardHeaderDecor, { borderColor: `${article.accent}30` }]} />
              <View style={[styles.cardHeaderDecor2, { borderColor: `${article.accent}20` }]} />

              <View style={styles.cardHeaderBottom}>
                <View style={[styles.tagPill, { borderColor: `${article.accent}55` }]}>
                  <Text style={[styles.tagText, { color: article.accent }]}>{article.tag}</Text>
                </View>
                <Text style={[styles.readTime, { color: `${article.accent}CC` }]}>
                  {article.readTime}
                </Text>
              </View>
            </View>

            {/* Card body */}
            <View style={styles.cardBody}>
              <Text style={styles.articleTitle} numberOfLines={2}>
                {article.title}
              </Text>
              <Text style={styles.articleExcerpt} numberOfLines={3}>
                {article.excerpt}
              </Text>

              {/* Author row */}
              <View style={styles.authorRow}>
                <View style={[styles.authorAvatar, { backgroundColor: `${article.accent}22`, borderColor: `${article.accent}44` }]}>
                  <Text style={[styles.authorInitial, { color: article.accent }]}>
                    {article.author.charAt(0)}
                  </Text>
                </View>
                <View style={styles.authorInfo}>
                  <Text style={styles.authorName}>{article.author}</Text>
                  <Text style={styles.authorRole}>{article.authorRole}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Dot indicators */}
      <View style={styles.dotsRow}>
        {ARTICLES.map((_, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => {
              setCurrentIndex(i);
              scrollRef.current?.scrollTo({ x: i * (CARD_WIDTH + 16), animated: true });
            }}
            style={[
              styles.dot,
              {
                width: i === currentIndex ? 24 : 8,
                backgroundColor: i === currentIndex ? Colors.earthGreen : Colors.border,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: 40,
    backgroundColor: Colors.creamBg,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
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
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
  carouselContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  articleCard: {
    backgroundColor: Colors.creamCard,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.sm,
  },
  cardHeader: {
    height: 140,
    position: 'relative',
    justifyContent: 'flex-end',
    padding: 14,
  },
  cardHeaderDecor: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    top: -40,
    right: -20,
  },
  cardHeaderDecor2: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    top: 30,
    left: -20,
  },
  cardHeaderBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  readTime: {
    fontSize: 11,
    fontWeight: '500',
  },
  cardBody: {
    padding: 16,
  },
  articleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
    lineHeight: 20,
    marginBottom: 8,
  },
  articleExcerpt: {
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 18,
    marginBottom: 14,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  authorAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  authorInitial: {
    fontSize: 12,
    fontWeight: '700',
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textDark,
  },
  authorRole: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});

export default ContentSection;
