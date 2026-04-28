import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login } = useAuth();

  const handleLogin = () => {
    login('leitor');
    navigation.navigate('Reader');
  };

  const loginAs = (role) => {
    login(role);
    const screens = { autor: 'Author', leitor: 'Reader', editor: 'Editor', admin: 'Admin' };
    navigation.navigate(screens[role]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.title}>Entrar</Text>
        
        <FormInput label="E-mail" placeholder="seu@email.com" />
        <FormInput label="Senha" placeholder="••••••••" secureTextEntry />

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.forgotLink}>Esqueci minha senha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.registerLink}>
          <Text style={styles.linkText}>Não tem conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.demoContainer}>
          <Text style={styles.demoText}>Demo: </Text>
          <TouchableOpacity onPress={() => loginAs('autor')}>
            <Text style={[styles.demoLink, { color: colors.primary }]}>Autor</Text>
          </TouchableOpacity>
          <Text style={styles.demoText}> · </Text>
          <TouchableOpacity onPress={() => loginAs('leitor')}>
            <Text style={[styles.demoLink, { color: colors.success }]}>Leitor</Text>
          </TouchableOpacity>
          <Text style={styles.demoText}> · </Text>
          <TouchableOpacity onPress={() => loginAs('editor')}>
            <Text style={[styles.demoLink, { color: colors.warning }]}>Editor</Text>
          </TouchableOpacity>
          <Text style={styles.demoText}> · </Text>
          <TouchableOpacity onPress={() => loginAs('admin')}>
            <Text style={[styles.demoLink, { color: colors.danger }]}>Admin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: colors.bgTertiary,
    padding: 16,
  },
  formCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 24,
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 20,
  },
  forgotLink: {
    fontSize: 12,
    color: colors.primary,
    marginBottom: 12,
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
  registerLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
  },
  linkText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  link: {
    fontSize: 13,
    color: colors.primary,
  },
  demoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 0.5,
    borderTopColor: colors.borderTertiary,
  },
  demoText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  demoLink: {
    fontSize: 11,
    fontWeight: '500',
  },
});