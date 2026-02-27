import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Colors } from '../theme/colors';

interface NavigationHeaderProps {
  onSubscribeClick: () => void;
}

const LINKS = ['Why Aavya', 'Plans', 'Impact', 'Stories'];

const NavigationHeader: React.FC<NavigationHeaderProps> = ({ onSubscribeClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <View style={styles.header}>
        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoLeaf}>🌿</Text>
          </View>
          <Text style={styles.logoText}>Aavya</Text>
        </View>

        {/* Right side actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.subscribeBtn}
            onPress={onSubscribeClick}
            activeOpacity={0.85}>
            <Text style={styles.subscribeBtnText}>Subscribe</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => setMenuOpen(true)}
            activeOpacity={0.7}>
            <View style={styles.hamburger} />
            <View style={[styles.hamburger, { marginTop: 4 }]} />
            <View style={[styles.hamburger, { marginTop: 4 }]} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Mobile Menu Modal */}
      <Modal
        visible={menuOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setMenuOpen(false)}>
        <View style={styles.menuOverlay}>
          <View style={styles.menuPanel}>
            <SafeAreaView>
              <View style={styles.menuHeader}>
                <View style={styles.logoRow}>
                  <View style={styles.logoCircle}>
                    <Text style={styles.logoLeaf}>🌿</Text>
                  </View>
                  <Text style={[styles.logoText, { color: Colors.earthGreen }]}>Aavya</Text>
                </View>
                <TouchableOpacity
                  onPress={() => setMenuOpen(false)}
                  style={styles.closeBtn}>
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>
              </View>

              {LINKS.map(link => (
                <TouchableOpacity
                  key={link}
                  style={styles.menuLink}
                  onPress={() => setMenuOpen(false)}>
                  <Text style={styles.menuLinkText}>{link}</Text>
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                style={styles.menuSubscribeBtn}
                onPress={() => {
                  setMenuOpen(false);
                  onSubscribeClick();
                }}
                activeOpacity={0.85}>
                <Text style={styles.menuSubscribeBtnText}>Subscribe Now</Text>
              </TouchableOpacity>
            </SafeAreaView>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.creamCard,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 100,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.earthGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLeaf: {
    fontSize: 16,
  },
  logoText: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.earthGreen,
    letterSpacing: -0.5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  subscribeBtn: {
    backgroundColor: Colors.earthGreen,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  subscribeBtnText: {
    color: Colors.cream,
    fontWeight: '700',
    fontSize: 13,
  },
  menuBtn: {
    padding: 6,
  },
  hamburger: {
    width: 22,
    height: 2,
    backgroundColor: Colors.earthGreen,
    borderRadius: 1,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  menuPanel: {
    backgroundColor: Colors.creamCard,
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    color: Colors.textDark,
    fontWeight: '600',
  },
  menuLink: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuLinkText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textDark,
  },
  menuSubscribeBtn: {
    backgroundColor: Colors.earthGreen,
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  menuSubscribeBtnText: {
    color: Colors.cream,
    fontWeight: '700',
    fontSize: 16,
  },
});

export default NavigationHeader;
