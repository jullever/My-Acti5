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

const AFFILIATION_BG = {
  'Z Fighter': '#eafaf1',
  'Army of Frieza': '#f5eef8',
  'Freelancer': '#eaf4fb',
  'Red Ribbon Army': '#fdf0ef',
  'Villain': '#fdf0ef',
  'Gods': '#fef9e7',
};

const getAffiliationColor = (affiliation) =>
  AFFILIATION_COLORS[affiliation] ?? '#555';

const getAffiliationBg = (affiliation) =>
  AFFILIATION_BG[affiliation] ?? '#f0f8ff';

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
      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }
      const data = await response.json();
      setCharacters(Array.isArray(data.items) ? data.items : []);
      setError(null);
    } catch (err) {
      setError('Failed to load characters. Please check your connection.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filtered = characters
    .filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchesGender = genderFilter === 'All' || c.gender === genderFilter;
      return matchesSearch && matchesGender;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  useEffect(() => {
    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0288d1" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => fetchCharacters()}
          accessibilityRole="button"
          accessibilityLabel="Retry loading characters"
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Dragon Ball Characters and Powers</Text>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search characters..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
          clearButtonMode="while-editing"
          accessibilityLabel="Search characters"
        />
        {search.length > 0 ? (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => setSearch('')}
            accessibilityRole="button"
            accessibilityLabel="Clear character search"
          >
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={styles.filterRow}>
        {GENDER_FILTERS.map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.filterBtn, genderFilter === g && styles.filterBtnActive]}
            onPress={() => setGenderFilter(g)}
            accessibilityRole="button"
            accessibilityState={{ selected: genderFilter === g }}
            accessibilityLabel={`Filter by ${g}`}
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
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>No characters found</Text>
            <Text style={styles.emptySubText}>Try a different name or filter</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[styles.card, { backgroundColor: getAffiliationBg(item.affiliation) }]}
            accessibilityLabel={`${item.name}, ${item.race}, ${item.affiliation}`}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.characterImage}
              resizeMode="contain"
              accessibilityLabel={`Portrait of ${item.name}`}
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
      <Text style={styles.footer}>Data from dragonball-api.com</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f4f8',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8f4f8',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#0288d1',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: '#0288d1',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 16,
    color: '#0277bd',
    letterSpacing: 1,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#fff',
    color: '#01579b',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#29b6f6',
    flex: 1,
  },
  clearButton: {
    marginLeft: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  clearButtonText: {
    color: '#0288d1',
    fontSize: 13,
    fontWeight: '700',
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
    borderColor: '#29b6f6',
  },
  filterBtnActive: {
    backgroundColor: '#29b6f6',
  },
  filterBtnText: {
    color: '#0288d1',
    fontSize: 13,
    fontWeight: '600',
  },
  filterBtnTextActive: {
    color: '#fff',
  },
  countText: {
    fontSize: 13,
    color: '#5c9bb5',
    textAlign: 'center',
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 14,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    flexDirection: 'row',
    overflow: 'hidden',
    borderLeftWidth: 4,
    borderLeftColor: '#29b6f6',
    shadowColor: '#0288d1',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  characterImage: {
    width: 100,
    height: 110,
    backgroundColor: '#b3e5fc',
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
    color: '#0288d1',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0277bd',
  },
  badge: {
    fontSize: 12,
    color: '#fff',
    backgroundColor: '#0288d1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 4,
    overflow: 'hidden',
  },
  description: {
    fontSize: 11,
    color: '#7a9eb5',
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
    color: '#5c9bb5',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
    gap: 8,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0288d1',
  },
  emptySubText: {
    fontSize: 13,
    color: '#5c9bb5',
  },
  footer: {
    fontSize: 11,
    color: '#5c9bb5',
    textAlign: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#b3e5fc',
  },
  statValue: {
    fontSize: 12,
    color: '#01579b',
    flexShrink: 1,
  },
});
