import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { UFS } from '../data/mockData';
import FormInput from '../components/FormInput';

export default function SearchUfScreen() {
  const navigation = useNavigation();
  const [selectedUf, setSelectedUf] = React.useState(UFS[0]);

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <View style={styles.formCard}>
        <Text style={styles.title}>Buscar por UF</Text>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Estado</Text>
          <View style={styles.selectContainer}>
            {UFS.map(uf => (
              <TouchableOpacity
                key={uf}
                style={[styles.ufOption, selectedUf === uf && styles.ufOptionActive]}
                onPress={() => setSelectedUf(uf)}
              >
                <Text style={[styles.ufText, selectedUf === uf && styles.ufTextActive]}>{uf}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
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
  selectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ufOption: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    backgroundColor: colors.bgPrimary,
  },
  ufOptionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  ufText: {
    fontSize: 13,
    color: colors.textPrimary,
  },
  ufTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});