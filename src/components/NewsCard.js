import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import Badge from './Badge';

const thumbColors = {
  thumbBlue: colors.thumbBlue,
  thumbGreen: colors.thumbGreen,
  thumbAmber: colors.thumbAmber,
  thumbRed: colors.thumbRed,
};

export default function NewsCard({ noticia, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.thumb, { backgroundColor: thumbColors[noticia.thumb] || colors.thumbBlue }]}>
        <Text style={styles.emoji}>{noticia.emoji}</Text>
      </View>
      <View style={styles.content}>
        <Badge text={noticia.categoria} color="blue" />
        <Text style={styles.title} numberOfLines={2}>{noticia.titulo}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaText}>{noticia.autor}</Text>
          <Text style={styles.metaText}>{noticia.uf}</Text>
          <Text style={styles.metaText}>{noticia.data}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  thumb: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  emoji: {
    fontSize: 28,
  },
  content: {
    gap: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    lineHeight: 20,
  },
  meta: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
});