import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { NOTICIAS, TAGS, UFS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Badge from '../components/Badge';
import FormInput from '../components/FormInput';
import Avatar from '../components/Avatar';

const sidebarItems = [
  { id: 'noticias', label: 'Minhas notícias' },
  { id: 'perfil', label: 'Meu perfil' },
  { id: 'nova', label: 'Nova notícia' },
];

export default function AuthorScreen() {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('noticias');
  const [noticias, setNoticias] = useState(NOTICIAS);

  const minhasNoticias = noticias.filter(n => n.autor === 'Carlos Melo');

  const renderContent = () => {
    switch (activeTab) {
      case 'noticias':
        return (
          <View>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Minhas notícias</Text>
              <TouchableOpacity 
                style={styles.smallButton} 
                onPress={() => setActiveTab('nova')}
              >
                <Text style={styles.smallButtonText}>+ Nova</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tableCard}>
              {minhasNoticias.map((n, index) => (
                <View key={n.id} style={[styles.tableRow, index === minhasNoticias.length - 1 && styles.lastRow]}>
                  <View style={styles.rowContent}>
                    <Text style={styles.rowTitle} numberOfLines={1}>{n.titulo}</Text>
                    <Text style={styles.rowMeta}>{n.uf}</Text>
                    <Badge 
                      text={n.publicada ? 'Publicada' : 'Rascunho'} 
                      color={n.publicada ? 'green' : 'amber'} 
                    />
                    <TouchableOpacity 
                      style={styles.smallButtonOutline}
                      onPress={() => setActiveTab('editar')}
                    >
                      <Text style={styles.smallButtonOutlineText}>Editar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );

      case 'perfil':
        return (
          <View>
            <View style={styles.profileCard}>
              <Avatar initials="CM" color="avBlue" size={56} />
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>Carlos Melo</Text>
                <Text style={styles.profileMeta}>carlos@mail.com · SP · Autor</Text>
              </View>
            </View>
            
            <View style={styles.formCard}>
              <FormInput label="Nome" value="Carlos Melo" />
              <FormInput label="E-mail" value="carlos@mail.com" />
              <View style={styles.formGroup}>
                <Text style={styles.label}>UF</Text>
                <View style={styles.ufContainer}>
                  {['SP', 'RJ'].map(uf => (
                    <TouchableOpacity key={uf} style={styles.ufChip}>
                      <Text style={styles.ufText}>{uf}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case 'nova':
      case 'editar':
        const isEdit = activeTab === 'editar';
        return (
          <View style={styles.formCard}>
            <Text style={styles.title}>{isEdit ? 'Editar notícia' : 'Nova notícia'}</Text>
            <FormInput label="Título" placeholder="Título da notícia" value={isEdit ? noticias[0].titulo : ''} />
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Categoria</Text>
              <View style={styles.optionsContainer}>
                {['Economia', 'Ciência', 'Esportes', 'Clima', 'Política'].map(cat => (
                  <TouchableOpacity key={cat} style={styles.optionChip}>
                    <Text style={styles.optionText}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Tag</Text>
              <View style={styles.optionsContainer}>
                {TAGS.map(tag => (
                  <TouchableOpacity key={tag} style={styles.optionChip}>
                    <Text style={styles.optionText}>{tag}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>UF</Text>
              <View style={styles.optionsContainer}>
                {UFS.map(uf => (
                  <TouchableOpacity key={uf} style={styles.optionChip}>
                    <Text style={styles.optionText}>{uf}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <FormInput 
              label="Conteúdo" 
              placeholder="Escreva o conteúdo da notícia..." 
              multiline 
              numberOfLines={6}
              value={isEdit ? noticias[0].corpo : ''}
            />

            <View style={styles.formActions}>
              <TouchableOpacity style={styles.button} onPress={() => setActiveTab('noticias')}>
                <Text style={styles.buttonText}>Salvar rascunho</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.buttonOutline} 
                onPress={() => setActiveTab('noticias')}
              >
                <Text style={styles.buttonOutlineText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Sidebar 
        items={sidebarItems} 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onLogout={logout}
      />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.bgTertiary,
    padding: 16,
    gap: 16,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  smallButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  smallButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  tableCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    overflow: 'hidden',
  },
  tableRow: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
    padding: 12,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowTitle: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
  },
  rowMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  smallButtonOutline: {
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  smallButtonOutlineText: {
    fontSize: 12,
    color: colors.textPrimary,
  },
  profileCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  profileMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  formCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 20,
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  ufContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  ufChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
  },
  ufText: {
    fontSize: 13,
    color: colors.textPrimary,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    backgroundColor: colors.bgPrimary,
  },
  optionText: {
    fontSize: 12,
    color: colors.textPrimary,
  },
  formActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  buttonOutline: {
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonOutlineText: {
    fontSize: 13,
    color: colors.textPrimary,
  },
});