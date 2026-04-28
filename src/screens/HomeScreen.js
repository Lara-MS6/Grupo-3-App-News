import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { NOTICIAS, TAGS } from '../data/mockData';
import NewsCard from '../components/NewsCard';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [activeTag, setActiveTag] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = NOTICIAS.filter(n => {
    const matchesTag = activeTag === 'Todos' || n.tag === activeTag;
    const matchesSearch = n.titulo.toLowerCase().includes(searchQuery.toLowerCase());
    return n.publicada && matchesTag && matchesSearch;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Últimas Notícias</Text>
        <Text style={styles.heroSubtitle}>Fique por dentro dos acontecimentos mais recentes</Text>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar notícias..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {/* Tags */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsContainer}>
        <View style={styles.tagsBar}>
          <TouchableOpacity
            style={[styles.tagChip, activeTag === 'Todos' && styles.tagChipActive]}
            onPress={() => setActiveTag('Todos')}
          >
            <Text style={[styles.tagText, activeTag === 'Todos' && styles.tagTextActive]}>Todos</Text>
          </TouchableOpacity>
          {TAGS.map(tag => (
            <TouchableOpacity
              key={tag}
              style={[styles.tagChip, activeTag === tag &&               styles.tagChipActive]}
              onPress={() => setActiveTag(tag)}
            >
              <Text style={[styles.tagText, activeTag === tag && styles.tagTextActive]}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* News Grid */}
      <View style={styles.newsGrid}>
        {filteredNews.map(noticia => (
          <NewsCard
            key={noticia.id}
            noticia={noticia}
            onPress={() => navigation.navigate('NewsDetail', { noticiaId: noticia.id })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgTertiary,
    padding: 16,
  },
  hero: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  searchBar: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: colors.bgPrimary,
    color: colors.textPrimary,
  },
  searchButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  tagsContainer: {
    marginBottom: 16,
  },
  tagsBar: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 16,
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    backgroundColor: colors.bgPrimary,
  },
  tagChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tagText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  tagTextActive: {
    color: '#fff',
  },
  newsGrid: {
    gap: 12,
    paddingBottom: 20,
  },
});