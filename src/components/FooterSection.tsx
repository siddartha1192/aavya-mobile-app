import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Colors } from '../theme/colors';

const LINKS = {
  'Quick Links': ['Why Aavya', 'Subscription Plans', 'Our Farm', 'Impact Tracker', 'Farm Stories'],
  'Support': ['FAQ', 'Contact Us', 'Track Order', 'Pause Delivery', 'Cancel Subscription'],
  'Company': ['About Aavya', 'Our Farmers', 'Careers', 'Media', 'Partner with Us'],
};

const SOCIALS = ['📸 Instagram', '▶️ YouTube', '👥 Facebook', '🐦 Twitter'];

const TRUST_SEALS = ['🌱 Organic Certified', '♻️ Plastic-Free', '🔒 ISO Food Safety', '✅ FSSAI Licensed'];

const FooterSection: React.FC = () => {
  const [email, setEmail] = useState('');

  return (
    <View style={styles.footer}>
      {/* Top curved transition */}
      <View style={styles.topCurve} />

      {/* Newsletter */}
      <View style={styles.newsletter}>
        <Text style={styles.newsletterTitle}>Get Weekly Farm Updates 🌾</Text>
        <Text style={styles.newsletterDesc}>
          Seasonal recipes, farming stories, and exclusive subscriber offers — straight from the field to your inbox.
        </Text>
        <View style={styles.newsletterRow}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            placeholderTextColor="rgba(255,255,255,0.35)"
            style={styles.emailInput}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.subscribeBtn} activeOpacity={0.85}>
            <Text style={styles.subscribeBtnText}>Subscribe</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Brand */}
      <View style={styles.brandSection}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoLeaf}>🌿</Text>
          </View>
          <Text style={styles.logoText}>Aavya</Text>
        </View>
        <Text style={styles.brandDesc}>
          Aavya — meaning "blessing" — is Hyderabad's most trusted farm-to-home vegetable delivery service. From our 1000-acre farmland to your table in 24 hours. Seedha khet se, aapke ghar tak.
        </Text>

        {/* Contact */}
        <View style={styles.contactList}>
          {[
            { icon: '📞', text: '+91 98765 43210' },
            { icon: '✉️', text: 'hello@aavya.farm' },
            { icon: '📍', text: 'Aavya Farms, Shadnagar, Hyderabad — 509216' },
          ].map(({ icon, text }) => (
            <View key={text} style={styles.contactRow}>
              <Text style={styles.contactIcon}>{icon}</Text>
              <Text style={styles.contactText}>{text}</Text>
            </View>
          ))}
        </View>

        {/* Socials */}
        <View style={styles.socialsRow}>
          {SOCIALS.map(social => (
            <TouchableOpacity key={social} style={styles.socialBtn} activeOpacity={0.7}>
              <Text style={styles.socialText}>{social}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      {/* Link sections */}
      {Object.entries(LINKS).map(([category, items]) => (
        <View key={category} style={styles.linkSection}>
          <Text style={styles.linkCategory}>{category}</Text>
          <View style={styles.linkGrid}>
            {items.map(item => (
              <TouchableOpacity key={item} activeOpacity={0.7}>
                <Text style={styles.linkItem}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.divider} />

      {/* Trust seals */}
      <View style={styles.trustSeals}>
        {TRUST_SEALS.map(seal => (
          <View key={seal} style={styles.sealPill}>
            <Text style={styles.sealText}>{seal}</Text>
          </View>
        ))}
      </View>

      {/* Copyright */}
      <Text style={styles.copyright}>
        © 2025 Aavya Farms Pvt. Ltd. · Hyderabad, Telangana
        {'\n'}Made with 🌱 for healthier families
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: Colors.earthGreenDark,
    paddingBottom: 40,
  },
  topCurve: {
    height: 32,
    backgroundColor: Colors.creamBg,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: 32,
  },
  newsletter: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  newsletterTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 8,
  },
  newsletterDesc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
    marginBottom: 16,
  },
  newsletterRow: {
    flexDirection: 'row',
    gap: 10,
  },
  emailInput: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: Colors.white,
    fontSize: 14,
  },
  subscribeBtn: {
    backgroundColor: Colors.sunriseOrange,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subscribeBtnText: {
    color: Colors.textDark,
    fontWeight: '700',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 24,
    marginVertical: 24,
  },
  brandSection: {
    paddingHorizontal: 24,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.sunriseOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLeaf: {
    fontSize: 16,
  },
  logoText: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
  },
  brandDesc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
    marginBottom: 20,
  },
  contactList: {
    gap: 10,
    marginBottom: 20,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  contactIcon: {
    fontSize: 14,
    marginTop: 1,
  },
  contactText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    flex: 1,
    lineHeight: 20,
  },
  socialsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  socialBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
  },
  socialText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '500',
  },
  linkSection: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  linkCategory: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 10,
  },
  linkGrid: {
    gap: 8,
  },
  linkItem: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
  },
  trustSeals: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sealPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
  },
  sealText: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.6)',
  },
  copyright: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.35)',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 24,
  },
});

export default FooterSection;
