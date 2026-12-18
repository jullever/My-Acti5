import React, { useContext } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { AppContext } from './AppContext';

export default function ProfileTab() {
  const { booking, saving, cancelBooking } = useContext(AppContext);

  if (saving) {
    return (
      <View style={styles.centered}>
        <Text style={styles.savingText}>⏳ Processing...</Text>
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyIcon}>🚗</Text>
        <Text style={styles.emptyTitle}>No Active Booking</Text>
        <Text style={styles.emptySub}>
          Go to the Spots tab and book a parking slot.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🎫 My Booking</Text>

      <View style={styles.ticket}>
        <View style={styles.ticketHeader}>
          <Text style={styles.ticketTitle}>Parking Confirmed</Text>
          <View style={styles.ticketBadge}>
            <Text style={styles.ticketBadgeText}>✓ Active</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Slot</Text>
          <Text style={styles.rowValue}>{booking.label}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Level</Text>
          <Text style={styles.rowValue}>{booking.level}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Type</Text>
          <Text style={styles.rowValue}>{booking.type}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Booked At</Text>
          <Text style={styles.rowValue}>{booking.bookedAt}</Text>
        </View>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={cancelBooking}
          disabled={saving}
        >
          <Text style={styles.cancelBtnText}>Cancel Booking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f6ff',
    padding: 16,
  },
  centered: {
    flex: 1,
    backgroundColor: '#f2f6ff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  savingText: {
    fontSize: 20,
    color: '#3498db',
    fontWeight: '600',
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  ticket: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ticketTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  ticketBadge: {
    backgroundColor: '#d4edda',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ticketBadgeText: {
    color: '#155724',
    fontWeight: '700',
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  rowLabel: {
    fontSize: 14,
    color: '#888',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  cancelBtn: {
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  cancelBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
