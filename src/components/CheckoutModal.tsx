import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors, Shadows } from '../theme/colors';

type BillingCycle = 'daily' | 'monthly' | 'annual';

interface CheckoutModalProps {
  plan: { name: string; price: number; cycle: BillingCycle } | null;
  onClose: () => void;
}

const VEGETABLES = [
  'Tomatoes 🍅', 'Spinach 🥬', 'Carrots 🥕', 'Brinjal 🍆', 'Capsicum 🫑',
  'Onions 🧅', 'Potatoes 🥔', 'Ladies Finger 🌿', 'Bitter Gourd', 'Ridge Gourd',
  'Bottle Gourd', 'Beans', 'Peas', 'Cabbage', 'Cauliflower 🥦',
  'Coriander', 'Methi Leaves', 'Curry Leaves', 'Drum Stick', 'Taro Root',
  'Ginger 🫚', 'Garlic', 'Green Chilli 🌶️', 'Cucumber 🥒', 'Radish',
];

const STEPS = [
  { id: 1, label: 'Plan', icon: '🛒' },
  { id: 2, label: 'Address', icon: '📍' },
  { id: 3, label: 'Veggies', icon: '🥬' },
  { id: 4, label: 'Payment', icon: '💳' },
];

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / GPay / PhonePe', sub: 'Instant · No charges', emoji: '📱' },
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay', emoji: '💳' },
  { id: 'netbanking', label: 'Net Banking', sub: 'All major banks supported', emoji: '🏦' },
  { id: 'wallet', label: 'Wallets', sub: 'Paytm, Amazon Pay, MobiKwik', emoji: '👛' },
];

const CheckoutModal: React.FC<CheckoutModalProps> = ({ plan, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [address, setAddress] = useState('');
  const [slot, setSlot] = useState<'6-7am' | '7-8am'>('6-7am');
  const [selectedVeggies, setSelectedVeggies] = useState<string[]>([
    'Tomatoes 🍅', 'Spinach 🥬', 'Carrots 🥕', 'Onions 🧅',
  ]);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [completed, setCompleted] = useState(false);

  const toggleVeggie = (v: string) => {
    setSelectedVeggies(prev =>
      prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v],
    );
  };

  const formatPrice = (p: number) => `₹${p.toLocaleString('en-IN')}`;
  const cycleLabel =
    plan?.cycle === 'daily' ? '/day' : plan?.cycle === 'monthly' ? '/month' : '/year';

  if (!plan) return null;

  // Confirmation screen
  if (completed) {
    return (
      <Modal visible transparent animationType="fade" onRequestClose={onClose}>
        <View style={styles.overlay}>
          <View style={styles.confirmCard}>
            <View style={styles.confirmIcon}>
              <Text style={styles.confirmIconText}>✓</Text>
            </View>
            <Text style={styles.confirmTitle}>You're All Set!</Text>
            <Text style={styles.confirmDesc}>
              Your <Text style={styles.confirmPlanName}>{plan.name}</Text> subscription is confirmed.
            </Text>
            <Text style={styles.confirmDesc}>
              First delivery: <Text style={{ fontWeight: '700' }}>Tomorrow by {slot === '6-7am' ? '7:00 AM' : '8:00 AM'}</Text>
            </Text>

            <View style={styles.ecoNote}>
              <Text style={styles.ecoNoteIcon}>🌿</Text>
              <Text style={styles.ecoNoteText}>
                You just saved <Text style={{ fontWeight: '700' }}>25 plastic bags</Text> this month. Aavya thanks you!
              </Text>
            </View>

            <View style={styles.confirmActions}>
              <TouchableOpacity style={styles.shareBtn} activeOpacity={0.85}>
                <Text style={styles.shareBtnText}>🔗 Share</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.trackBtn} onPress={onClose} activeOpacity={0.85}>
                <Text style={styles.trackBtnText}>Track Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.sheetHeader}>
            <View>
              <Text style={styles.sheetTitle}>
                {currentStep === 1 && 'Confirm Your Plan'}
                {currentStep === 2 && 'Delivery Details'}
                {currentStep === 3 && 'Your Preferences'}
                {currentStep === 4 && 'Complete Payment'}
              </Text>
              <Text style={styles.sheetStep}>Step {currentStep} of 4</Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Step Progress */}
          <View style={styles.stepsRow}>
            {STEPS.map((step, i) => {
              const isActive = currentStep === step.id;
              const isDone = currentStep > step.id;
              return (
                <React.Fragment key={step.id}>
                  <View style={styles.stepItem}>
                    <TouchableOpacity
                      onPress={() => isDone && setCurrentStep(step.id)}
                      style={[
                        styles.stepCircle,
                        isActive && styles.stepCircleActive,
                        isDone && styles.stepCircleDone,
                      ]}>
                      <Text style={[styles.stepIcon, (isActive || isDone) && styles.stepIconActive]}>
                        {isDone ? '✓' : step.icon}
                      </Text>
                    </TouchableOpacity>
                    <Text style={[styles.stepLabel, isActive && styles.stepLabelActive]}>
                      {step.label}
                    </Text>
                  </View>
                  {i < STEPS.length - 1 && (
                    <View style={[styles.stepLine, isDone && styles.stepLineDone]} />
                  )}
                </React.Fragment>
              );
            })}
          </View>

          {/* Content */}
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Step 1: Plan */}
            {currentStep === 1 && (
              <View style={styles.stepContent}>
                <View style={styles.planSummaryCard}>
                  <View style={styles.planSummaryTop}>
                    <View>
                      <Text style={styles.planSummaryName}>{plan.name}</Text>
                      <Text style={styles.planSummaryCycle}>Billed {plan.cycle}</Text>
                    </View>
                    <View style={styles.planSummaryRight}>
                      <Text style={styles.planSummaryPrice}>{formatPrice(plan.price)}</Text>
                      <Text style={styles.planSummaryLabel}>{cycleLabel}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.benefitsGrid}>
                  {[
                    { label: 'Cancel Anytime', icon: '✕' },
                    { label: '7-Day Trial', icon: '⏱' },
                    { label: 'Eco Packaging', icon: '🌿' },
                  ].map(b => (
                    <View key={b.label} style={styles.benefitCard}>
                      <Text style={styles.benefitIcon}>{b.icon}</Text>
                      <Text style={styles.benefitLabel}>{b.label}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Step 2: Address */}
            {currentStep === 2 && (
              <View style={styles.stepContent}>
                <Text style={styles.fieldLabel}>DELIVERY ADDRESS</Text>
                <TextInput
                  value={address}
                  onChangeText={setAddress}
                  multiline
                  numberOfLines={3}
                  placeholder="Flat 4B, Sri Residency, Jubilee Hills, Hyderabad — 500033"
                  placeholderTextColor={Colors.textMuted}
                  style={styles.addressInput}
                />
                <Text style={[styles.fieldLabel, { marginTop: 20 }]}>DELIVERY SLOT</Text>
                <View style={styles.slotsRow}>
                  {[
                    { id: '6-7am', label: '6:00 – 7:00 AM', sub: 'Early Bird · Most Popular' },
                    { id: '7-8am', label: '7:00 – 8:00 AM', sub: 'Flexible Morning' },
                  ].map(s => (
                    <TouchableOpacity
                      key={s.id}
                      style={[styles.slotCard, slot === s.id && styles.slotCardActive]}
                      onPress={() => setSlot(s.id as '6-7am' | '7-8am')}
                      activeOpacity={0.85}>
                      <Text style={[styles.slotIcon, slot === s.id && styles.slotIconActive]}>⏰</Text>
                      <Text style={styles.slotLabel}>{s.label}</Text>
                      <Text style={styles.slotSub}>{s.sub}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Step 3: Veggies */}
            {currentStep === 3 && (
              <View style={styles.stepContent}>
                <View style={styles.veggiesHeader}>
                  <Text style={styles.veggiesHint}>
                    Pick your favorites — we'll include them when available
                  </Text>
                  <View style={styles.selectedCount}>
                    <Text style={styles.selectedCountText}>{selectedVeggies.length} selected</Text>
                  </View>
                </View>
                <View style={styles.veggiesGrid}>
                  {VEGETABLES.map(v => {
                    const isSelected = selectedVeggies.includes(v);
                    return (
                      <TouchableOpacity
                        key={v}
                        style={[styles.veggieChip, isSelected && styles.veggieChipSelected]}
                        onPress={() => toggleVeggie(v)}
                        activeOpacity={0.8}>
                        <View style={[styles.veggieCheck, isSelected && styles.veggieCheckSelected]}>
                          {isSelected && <Text style={styles.veggieCheckMark}>✓</Text>}
                        </View>
                        <Text style={styles.veggieText} numberOfLines={1}>{v}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            {/* Step 4: Payment */}
            {currentStep === 4 && (
              <View style={styles.stepContent}>
                {PAYMENT_METHODS.map(pm => (
                  <TouchableOpacity
                    key={pm.id}
                    style={[styles.paymentOption, paymentMethod === pm.id && styles.paymentOptionActive]}
                    onPress={() => setPaymentMethod(pm.id)}
                    activeOpacity={0.85}>
                    <Text style={styles.paymentEmoji}>{pm.emoji}</Text>
                    <View style={styles.paymentInfo}>
                      <Text style={styles.paymentLabel}>{pm.label}</Text>
                      <Text style={styles.paymentSub}>{pm.sub}</Text>
                    </View>
                    <View style={[styles.radioCircle, paymentMethod === pm.id && styles.radioCircleActive]}>
                      {paymentMethod === pm.id && <Text style={styles.radioCheck}>✓</Text>}
                    </View>
                  </TouchableOpacity>
                ))}

                {/* Order Summary */}
                <View style={styles.orderSummary}>
                  <Text style={styles.orderSummaryTitle}>ORDER SUMMARY</Text>
                  <View style={styles.orderRow}>
                    <Text style={styles.orderRowLabel}>{plan.name}</Text>
                    <Text style={styles.orderRowValue}>{formatPrice(plan.price)}</Text>
                  </View>
                  <View style={styles.orderRow}>
                    <Text style={styles.orderRowLabel}>Delivery</Text>
                    <Text style={[styles.orderRowValue, { color: Colors.earthGreen }]}>FREE</Text>
                  </View>
                  <View style={[styles.orderRow, styles.orderTotalRow]}>
                    <Text style={styles.orderTotalLabel}>Total ({plan.cycle})</Text>
                    <Text style={styles.orderTotalValue}>{formatPrice(plan.price)}</Text>
                  </View>
                </View>
              </View>
            )}
          </ScrollView>

          {/* Footer Navigation */}
          <View style={styles.sheetFooter}>
            {currentStep > 1 && (
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => setCurrentStep(s => s - 1)}
                activeOpacity={0.85}>
                <Text style={styles.backBtnText}>← Back</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.continueBtn}
              onPress={() => {
                if (currentStep < 4) {
                  setCurrentStep(s => s + 1);
                } else {
                  setCompleted(true);
                }
              }}
              activeOpacity={0.85}>
              <Text style={styles.continueBtnText}>
                {currentStep === 4 ? 'Confirm & Pay' : 'Continue →'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.creamCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '92%',
    ...Shadows.lg,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textDark,
  },
  sheetStep: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    color: Colors.textDark,
    fontWeight: '600',
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: Colors.earthGreen,
  },
  stepCircleDone: {
    backgroundColor: 'rgba(45,106,79,0.15)',
  },
  stepIcon: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  stepIconActive: {
    color: Colors.white,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  stepLabelActive: {
    color: Colors.earthGreen,
  },
  stepLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 14,
  },
  stepLineDone: {
    backgroundColor: 'rgba(45,106,79,0.3)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  stepContent: {
    paddingVertical: 20,
  },
  // Step 1: Plan
  planSummaryCard: {
    backgroundColor: 'rgba(45,106,79,0.04)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(45,106,79,0.15)',
    marginBottom: 16,
  },
  planSummaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  planSummaryName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.earthGreen,
    marginBottom: 4,
  },
  planSummaryCycle: {
    fontSize: 12,
    color: Colors.textMuted,
    textTransform: 'capitalize',
  },
  planSummaryRight: {
    alignItems: 'flex-end',
  },
  planSummaryPrice: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.earthGreen,
    letterSpacing: -0.5,
  },
  planSummaryLabel: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  benefitsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  benefitCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(120,90,70,0.08)',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  benefitIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  benefitLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
    textAlign: 'center',
  },
  // Step 2: Address
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.textMuted,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  addressInput: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    fontSize: 14,
    color: Colors.textDark,
    backgroundColor: Colors.cream,
    minHeight: 90,
    textAlignVertical: 'top',
  },
  slotsRow: {
    gap: 10,
  },
  slotCard: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
  },
  slotCardActive: {
    borderColor: Colors.earthGreen,
    backgroundColor: 'rgba(45,106,79,0.05)',
  },
  slotIcon: {
    fontSize: 16,
    marginBottom: 6,
    color: Colors.textMuted,
  },
  slotIconActive: {
    color: Colors.earthGreen,
  },
  slotLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 2,
  },
  slotSub: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  // Step 3: Veggies
  veggiesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  veggiesHint: {
    fontSize: 12,
    color: Colors.textMuted,
    flex: 1,
  },
  selectedCount: {
    backgroundColor: 'rgba(45,106,79,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  selectedCountText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.earthGreen,
  },
  veggiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  veggieChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
    width: '47%',
  },
  veggieChipSelected: {
    borderColor: Colors.earthGreen,
    backgroundColor: 'rgba(45,106,79,0.05)',
  },
  veggieCheck: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  veggieCheckSelected: {
    backgroundColor: Colors.earthGreen,
    borderColor: Colors.earthGreen,
  },
  veggieCheckMark: {
    fontSize: 10,
    color: Colors.white,
    fontWeight: '700',
  },
  veggieText: {
    fontSize: 12,
    color: Colors.textDark,
    flex: 1,
    fontWeight: '500',
  },
  // Step 4: Payment
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  paymentOptionActive: {
    borderColor: Colors.earthGreen,
    backgroundColor: 'rgba(45,106,79,0.04)',
  },
  paymentEmoji: {
    fontSize: 22,
    width: 32,
    textAlign: 'center',
  },
  paymentInfo: {
    flex: 1,
  },
  paymentLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 2,
  },
  paymentSub: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    backgroundColor: Colors.earthGreen,
    borderColor: Colors.earthGreen,
  },
  radioCheck: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '700',
  },
  orderSummary: {
    backgroundColor: 'rgba(120,90,70,0.06)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 16,
  },
  orderSummaryTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  orderRowLabel: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  orderRowValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
  },
  orderTotalRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 4,
    marginBottom: 0,
  },
  orderTotalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
  },
  orderTotalValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.earthGreen,
  },
  // Footer
  sheetFooter: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  backBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
  },
  continueBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.earthGreen,
    ...Shadows.md,
  },
  continueBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.cream,
  },
  // Confirmation
  confirmCard: {
    backgroundColor: Colors.creamCard,
    borderRadius: 28,
    padding: 32,
    marginHorizontal: 24,
    alignItems: 'center',
    ...Shadows.lg,
  },
  confirmIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(45,106,79,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  confirmIconText: {
    fontSize: 28,
    color: Colors.earthGreen,
    fontWeight: '700',
  },
  confirmTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: 8,
  },
  confirmDesc: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 22,
  },
  confirmPlanName: {
    fontWeight: '700',
    color: Colors.earthGreen,
  },
  ecoNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: 'rgba(45,106,79,0.06)',
    borderRadius: 14,
    padding: 14,
    marginTop: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(45,106,79,0.15)',
    width: '100%',
  },
  ecoNoteIcon: {
    fontSize: 18,
  },
  ecoNoteText: {
    fontSize: 13,
    color: Colors.earthGreen,
    flex: 1,
    lineHeight: 20,
  },
  confirmActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  shareBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  shareBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
  },
  trackBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.earthGreen,
    ...Shadows.sm,
  },
  trackBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.cream,
  },
});

export default CheckoutModal;
