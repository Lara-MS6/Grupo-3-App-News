import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { NOTICIAS, COMENTARIOS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Badge from '../components/Badge';

const thumbColors = {
  thumbBlue: colors.thumbBlue,
  thumbGreen: colors.thumbGreen,
  thumbAmber: colors.thumbAmber,
  thumbRed: colors.thumbRed,
};

export default function NewsDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { currentUser } = useAuth();
  const { noticiaId } = route.params;
  
  const noticia = NOTICIAS.find(n => n.id === noticiaId);
  const [comentarios, setComentarios] = useState(COMENTARIOS.filter(c => c.noticiaId === noticiaId));
  const [novoComentario, setNovoComentario] = useState('');

  if (!noticia) return null;

  const submitComment = () => {
    if (!novoComentario.trim()) return;
    setComentarios([
      ...comentarios,
      {
        id: Date.now(),
        noticiaId,
        autor: currentUser.nome,
        texto: novoComentario.trim(),
      }
    ]);
    setNovoComentario('');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <View style={styles.articleCard}>
        <View style={styles.badges}>
          <Badge text={noticia.categoria} color="blue" />
          <Badge text={noticia.uf} color="green" />
        </View>
        
        <Text style={styles.title}>{noticia.titulo}</Text>
        
        <View style={styles.meta}>
          <Text style={styles.metaText}>Por {noticia.autor}</Text>
          <Text style={styles.metaText}>{noticia.data}</Text>
        </View>

        <View style={[styles.thumb, { backgroundColor: thumbColors[noticia.thumb] }]}>
          <Text style={styles.emoji}>{noticia.emoji}</Text>
        </View>

        <Text style={styles.body}>{noticia.corpo}</Text>
      </View>

      <View style={styles.commentsSection}>
        <Text style={styles.commentsTitle}>Comentários ({comentarios.length})</Text>
        
        {comentarios.map(c => (
          <View key={c.id} style={styles.commentItem}>
            <Text style={styles.commentAuthor}>{c.autor}</Text>
            <Text style={styles.commentText}>{c.texto}</Text>
          </View>
        ))}

        {comentarios.length === 0 && (
          <Text style={styles.noComments}>Seja o primeiro a comentar.</Text>
        )}

        {currentUser ? (
          <View style={styles.commentInputArea}>
            <TextInput
              style={styles.commentInput}
              placeholder="Escreva um comentário..."
              placeholderTextColor={colors.textSecondary}
              value={novoComentario}
              onChangeText={setNovoComentario}
            />
            <TouchableOpacity style={styles.publishButton} onPress={submitComment}>
              <Text style={styles.publishButtonText}>Publicar</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginNote}>
              <Text style={styles.loginLink}>Faça login</Text> para comentar.
            </Text>
          </TouchableOpacity>
        )}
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
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  articleCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 12,
    lineHeight: 28,
  },
  meta: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  thumb: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emoji: {
    fontSize: 48,
  },
  body: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  commentsSection: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  commentsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  commentItem: {
    borderTopWidth: 0.5,
    borderTopColor: colors.borderTertiary,
    paddingVertical: 10,
  },
  commentAuthor: {
    fontWeight: '500',
    fontSize: 13,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  commentText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  noComments: {
    fontSize: 13,
    color: colors.textSecondary,
    paddingVertical: 8,
  },
  commentInputArea: {
    marginTop: 10,
  },
  commentInput: {
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    borderRadius: 8,
    padding: 10,
    fontSize: 13,
    backgroundColor: colors.bgPrimary,
    color: colors.textPrimary,
  },
  publishButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  publishButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  loginNote: {
    marginTop: 10,
    fontSize: 12,
    color: colors.textSecondary,
  },
  loginLink: {
    color: colors.primary,
  },
});