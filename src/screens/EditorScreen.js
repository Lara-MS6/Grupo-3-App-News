import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { NOTICIAS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import FormInput from '../components/FormInput';
import Avatar from '../components/Avatar';

const sidebarItems = [
  { id: 'painel', label: 'Painel' },
  { id: 'perfil', label: 'Meu perfil' },
];

export default function EditorScreen() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('painel');
  const [noticias, setNoticias] = useState(NOTICIAS);

  const publicarNoticia = (id) => {
    setNoticias(noticias.map(n => n.id === id ? { ...n, publicada: true } : n));
  };

  const despublicarNoticia = (id) => {
    setNoticias(noticias.map(n => n.id === id ? { ...n, publicada: false } : n));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'painel':
        const pendentes = noticias.filter(n => !n.publicada);
        const publicadas = noticias.filter(n => n.publicada);

        return (
          <View>
            <Text style={styles.headerTitle}>Painel do editor</Text>
            
            <View style={styles.panelGrid}>
              <View style={styles.panelCard}>
                <Text style={styles.panelTitle}>Aguardando publicação</Text>
                {pendentes.length > 0 ? pendentes.map(n => (
                  <View key={n.id} style={styles.newsRow}>
                    <Text style={styles.newsRowTitle} numberOfLines={1}>{n.titulo}</Text>
                    <TouchableOpacity 
                      style={styles.smallButton}
                      onPress={() => publicarNoticia(n.id)}
                    >
                      <Text style={styles.smallButtonText}>Publicar</Text>
                    </TouchableOpacity>
                  </View>
                )) : (
                  <Text style={styles.emptyText}>Nenhuma pendente.</Text>
                )}
              </View>

              <View style={styles.panelCard}>
                <Text style={styles.panelTitle}>Publicadas</Text>
                {publicadas.map(n => (
                  <View key={n.id} style={styles.newsRow}>
                    <Text style={styles.newsRowTitle} numberOfLines={1}>{n.titulo}</Text>
                    <TouchableOpacity 
                      style={styles.smallButtonOutline}
                      onPress={() => despublicarNoticia(n.id)}
                    >
                      <Text style={styles.smallButtonOutlineText}>Despublicar</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          </View>
        );

      case 'perfil':
        return (
          <View>
            <View style={styles.profileCard}>
              <Avatar initials="LB" color="avPurple" size={56} />
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>Luisa B.</Text>
                <Text style={styles.profileMeta}>luisa@mail.com · DF · Editor</Text>
              </View>
            </View>
            
            <View style={styles.formCard}>
              <FormInput label="Nome" value="Luisa B." />
              <FormInput label="E-mail" value="luisa@mail.com" />
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Salvar</Text>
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
  headerTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  panelGrid: {
    gap: 12,
  },
  panelCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  panelTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    marginBottom: 12,
  },
  newsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
  },
  newsRowTitle: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    marginRight: 8,
  },
  emptyText: {
    fontSize: 13,
    color: colors.textSecondary,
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
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});