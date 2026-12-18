import React, { useContext } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { AppContext } from './AppContext';

export default function HomeTab() {
  const { spots, booking, saving, bookSpot } = useContext(AppContext);

  const renderSpot = ({ item }) => {
    const isBooked = item.taken;
    const isMySpot = booking?.id === item.id;

    return (
      <View style={[styles.card, isBooked && styles.cardTaken]}>
        <View style={styles.cardLeft}>
          <Text style={styles.slotLabel}>{item.label}</Text>
          <Text style={styles.slotSub}>{item.level} · {item.type}</Text>
        </View>

        <View style={styles.cardRight}>
          {isMySpot ? (
            <View style={styles.badgeMine}>
              <Text style={styles.badgeMineText}>Your Spot</Text>
            </View>
          ) : isBooked ? (
            <View style={styles.badgeTaken}>
              <Text style={styles.badgeTakenText}>Taken</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.bookBtn, (saving || booking) && styles.bookBtnDisabled]}
              onPress={() => bookSpot(item)}
              disabled={saving || !!booking}
            >
              <Text style={styles.bookBtnText}>
                {saving ? 'Booking...' : 'Book'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🅿️ Available Parking Spots</Text>
      {booking && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            You have an active booking: {booking.label}
          </Text>
        </View>
      )}
      <FlatList
        data={spots}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={renderSpot}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f6ff',
    paddingTop: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  banner: {
    backgroundColor: '#d4edda',
    marginHorizontal: 16,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  bannerText: {
    color: '#155724',
    fontWeight: '600',
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTaken: {
    backgroundColor: '#f8f8f8',
    opacity: 0.7,
  },
  cardLeft: {
    gap: 4,
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  slotLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  slotSub: {
    fontSize: 12,
    color: '#888',
  },
  bookBtn: {
    backgroundColor: '#3498db',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },
  bookBtnDisabled: {
    backgroundColor: '#a0c4e8',
  },
  bookBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  badgeTaken: {
    backgroundColor: '#ffe0e0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeTakenText: {
    color: '#c0392b',
    fontWeight: '700',
    fontSize: 13,
  },
  badgeMine: {
    backgroundColor: '#d4edda',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeMineText: {
    color: '#155724',
    fontWeight: '700',
    fontSize: 13,
  },
});
