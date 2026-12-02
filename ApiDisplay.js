import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ApiDisplay() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data once when the component mounts
  useEffect(() => {
    const fetchDogs = async () => {
      try {
        // Returns 15 random dog images from The Dog API
        const response = await fetch(
          'https://api.thedogapi.com/v1/images/search?limit=15'
        );
        const data = await response.json();
        setDogs(data);
      } catch (err) {
        setError('Failed to load dogs. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchDogs();
  }, []); // empty array → runs only on mount

  // Loading state
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#e67e22" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  // Success: render the fetched dog images
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>� Random Dogs</Text>
      <FlatList
        data={dogs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.url }}
              style={styles.dogImage}
              resizeMode="cover"
            />
            <Text style={styles.label}>Dog #{index + 1}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff8f0',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff8f0',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#555',
  },
  errorText: {
    fontSize: 16,
    color: '#c0392b',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 16,
    color: '#e67e22',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  dogImage: {
    width: '100%',
    height: 220,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    padding: 10,
    textAlign: 'center',
  },
});
