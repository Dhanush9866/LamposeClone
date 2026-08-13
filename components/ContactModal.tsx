import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Property } from '../types/property';
import COLORS from '../constants/colors';
import { RADIUS, SHADOWS, SPACING } from '../constants/theme';
import { Phone, MessageSquare, X, CheckCircle, Clock, ShieldCheck } from './Icons';

interface ContactModalProps {
  visible: boolean;
  onClose: () => void;
  property: Property;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  visible,
  onClose,
  property,
}) => {
  const [inquirySent, setInquirySent] = useState(false);

  const handleCallMock = () => {
    Alert.alert(
      'Mock Phone Call',
      `Simulating call to ${property.name} manager at ${property.phone}.\n\n(No real cellular call will be initiated in offline MVP mode).`,
      [{ text: 'OK' }]
    );
  };

  const handleWhatsAppMock = () => {
    Alert.alert(
      'Mock WhatsApp Message',
      `Opening WhatsApp chat with ${property.phone} for stay "${property.name}".\n\n(No external app redirect in offline mode).`,
      [{ text: 'OK' }]
    );
  };

  const handleSendInquiry = () => {
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      onClose();
      Alert.alert(
        'Inquiry Submitted!',
        'The property owner will respond to your contact details shortly.'
      );
    }, 1500);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent={true} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Contact Property</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <View style={styles.propertyHeader}>
            <Text style={styles.propertyName} numberOfLines={1}>
              {property.name}
            </Text>
            <Text style={styles.propertyLocation}>
              {property.area}, {property.location}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <View style={styles.infoRow}>
              <Clock size={16} color={COLORS.primary} />
              <Text style={styles.infoText}>Contact Hours: 8:00 AM – 9:00 PM</Text>
            </View>
            <View style={styles.infoRow}>
              <ShieldCheck size={16} color={COLORS.success} />
              <Text style={styles.infoText}>Verified Property Host & Security</Text>
            </View>
          </View>

          <View style={styles.phoneBox}>
            <Text style={styles.phoneLabel}>Direct Phone Number</Text>
            <Text style={styles.phoneNumber}>{property.phone}</Text>
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.callBtn} onPress={handleCallMock} activeOpacity={0.88}>
              <Phone size={18} color="#FFFFFF" />
              <Text style={styles.callBtnText}>Call Manager</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.whatsappBtn} onPress={handleWhatsAppMock} activeOpacity={0.88}>
              <MessageSquare size={18} color="#FFFFFF" />
              <Text style={styles.whatsappBtnText}>WhatsApp Chat</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inquirySection}>
            <TouchableOpacity
              style={[styles.inquiryBtn, inquirySent && styles.inquiryBtnSent]}
              onPress={handleSendInquiry}
              disabled={inquirySent}
              activeOpacity={0.88}
            >
              {inquirySent ? (
                <>
                  <CheckCircle size={18} color="#FFFFFF" />
                  <Text style={styles.inquiryBtnText}>Inquiry Sent!</Text>
                </>
              ) : (
                <Text style={styles.inquiryBtnText}>Send Instant Callback Request</Text>
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.disclaimer}>
            Offline Demo: Calls & messages are simulated locally.
          </Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.large,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  closeBtn: {
    padding: SPACING.xs,
  },
  propertyHeader: {
    marginBottom: SPACING.md,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: RADIUS.sm,
  },
  propertyName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  propertyLocation: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  infoBox: {
    marginBottom: SPACING.md,
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  phoneBox: {
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  phoneLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primaryDark,
    marginBottom: 2,
  },
  phoneNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    gap: 8,
  },
  callBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  whatsappBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#25D366',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    gap: 8,
  },
  whatsappBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  inquirySection: {
    marginBottom: SPACING.sm,
  },
  inquiryBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  inquiryBtnSent: {
    backgroundColor: COLORS.success,
  },
  inquiryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  disclaimer: {
    fontSize: 11,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
});

export default ContactModal;
