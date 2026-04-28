import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { NOTICIAS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import NewsCard from '../components/NewsCard';
import FormInput from '../components/FormInput';
import Avatar from '../components/Avatar';

const sidebarItems = [
  { id: 'feed', label: 'Feed de notícias' },
  { id: 'perfil', label: 'Meu perfil' },
];

export default function ReaderScreen() {
  const navigation = useNavigation();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('feed');

  const renderContent = () => {
    switch (activeTab) {
      case 'feed':
        return (
          <View>
            <Text style={styles.headerTitle}>Feed de notícias</Text>
            <View style={styles.newsGrid}>
              {NOTICIAS.filter(n => n.publicada).map(noticia => (
                <NewsCard
                  key={noticia.id}
                  noticia={noticia}
                  onPress={() => navigation.navigate('NewsDetail', { noticiaId: noticia.id })}
                />
              ))}
            </View>
          </View>
        );

      case 'perfil':
        return (
          <View>
            <View style={styles.profileCard}>
              <Avatar initials="PA" color="avGreen" size={56} />
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>Pedro Alves</Text>
                <Text style={styles.profileMeta}>pedro@mail.com · RJ · Leitor</Text>
              </View>
            </View>
            
            <View style={styles.formCard}>
              <FormInput label="Nome" value="Pedro Alves" />
              <FormInput label="E-mail" value="pedro@mail.com" />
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
  newsGrid: {
    gap: 12,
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