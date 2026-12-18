import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const AFFILIATION_COLORS = {
  'Z Fighter': '#27ae60',
  'Army of Frieza': '#8e44ad',
  'Freelancer': '#2980b9',
  'Red Ribbon Army': '#c0392b',
  'Villain': '#c0392b',
  'Gods': '#f39c12',
};

const getAffiliationColor = (affiliation) =>
  AFFILIATION_COLORS[affiliation] ?? '#555';

const GENDER_FILTERS = ['All', 'Male', 'Female'];

export default function HomeScreen() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchCharacters = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const response = await fetch(
        'https://dragonball-api.com/api/characters?limit=40'
      );
      const data = await response.json();
      setCharacters(data.items);
      setError(null);
    } catch (err) {
      setError('Failed to load characters. Please check your connection.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filtered = characters.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesGender = genderFilter === 'All' || c.gender === genderFilter;
    return matchesSearch && matchesGender;
  });

  useEffect(() => {
    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#f5a623" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Dragon Ball Characters and Power</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Search characters..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />
      <View style={styles.filterRow}>
        {GENDER_FILTERS.map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.filterBtn, genderFilter === g && styles.filterBtnActive]}
            onPress={() => setGenderFilter(g)}
          >
            <Text style={[styles.filterBtnText, genderFilter === g && styles.filterBtnTextActive]}>
              {g}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.countText}>
        {filtered.length} character{filtered.length !== 1 ? 's' : ''} found
      </Text>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={() => fetchCharacters(true)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.characterImage}
              resizeMode="contain"
            />
            <View style={styles.info}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.genderIcon}>
                  {item.gender === 'Male' ? '♂' : item.gender === 'Female' ? '♀' : '⚪'}
                </Text>
              </View>
              <Text style={styles.badge}>{item.race}</Text>
              <View style={styles.row}>
                <Text style={styles.statLabel}>Ki: </Text>
                <Text style={styles.statValue}>{item.ki}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.statLabel}>Max Ki: </Text>
                <Text style={styles.statValue}>{item.maxKi}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.statLabel}>Affiliation: </Text>
                <Text style={[styles.affiliationBadge, { backgroundColor: getAffiliationColor(item.affiliation) }]}>
                  {item.affiliation}
                </Text>
              </View>
              {item.description ? (
                <Text style={styles.description} numberOfLines={2}>
                  {item.description}
                </Text>
              ) : null}
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#f5a623',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 16,
    color: '#f5a623',
    letterSpacing: 1,
  },
  searchInput: {
    backgroundColor: '#16213e',
    color: '#fff',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#f5a623',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f5a623',
  },
  filterBtnActive: {
    backgroundColor: '#f5a623',
  },
  filterBtnText: {
    color: '#f5a623',
    fontSize: 13,
    fontWeight: '600',
  },
  filterBtnTextActive: {
    color: '#1a1a2e',
  },
  countText: {
    fontSize: 13,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 14,
  },
  card: {
    backgroundColor: '#16213e',
    borderRadius: 14,
    flexDirection: 'row',
    overflow: 'hidden',
    borderLeftWidth: 4,
    borderLeftColor: '#f5a623',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  characterImage: {
    width: 100,
    height: 110,
    backgroundColor: '#0f3460',
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  genderIcon: {
    fontSize: 16,
    color: '#f5a623',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f5a623',
  },
  badge: {
    fontSize: 12,
    color: '#fff',
    backgroundColor: '#0f3460',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 4,
    overflow: 'hidden',
  },
  description: {
    fontSize: 11,
    color: '#999',
    marginTop: 5,
    lineHeight: 16,
    fontStyle: 'italic',
  },
  affiliationBadge: {
    fontSize: 11,
    color: '#fff',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
  },
  statLabel: {
    fontSize: 12,
    color: '#aaa',
    fontWeight: '600',
  },
  statValue: {
    fontSize: 12,
    color: '#ddd',
    flexShrink: 1,
  },
});
