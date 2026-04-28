import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { NOTICIAS, USUARIOS, TAGS, COMENTARIOS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import FormInput from '../components/FormInput';

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'noticias', label: 'CRUD Notícias' },
  { id: 'usuarios', label: 'CRUD Usuários' },
  { id: 'tags', label: 'CRUD Tags' },
  { id: 'cidades', label: 'CRUD Cidades' },
  { id: 'perfis', label: 'CRUD Perfis' },
  { id: 'uf', label: 'CRUD UF' },
  { id: 'comentarios', label: 'Comentários' },
];

export default function AdminScreen() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [comentarios, setComentarios] = useState(COMENTARIOS);
  const [noticias, setNoticias] = useState(NOTICIAS);

  const deleteComment = (id) => {
    setComentarios(comentarios.filter(c => c.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <View>
            <Text style={styles.headerTitle}>Dashboard</Text>
            
            <View style={styles.statGrid}>
              <StatCard label="Notícias" value={noticias.length} />
              <StatCard label="Usuários" value={USUARIOS.length} />
              <StatCard label="Comentários" value={comentarios.length} />
              <StatCard label="Tags" value={TAGS.length} />
            </View>

            <View style={styles.tableCard}>
              <View style={styles.tableHead}>
                <Text style={styles.tableHeadTitle}>Atividade recente</Text>
              </View>
              {noticias.map((n, index) => (
                <View key={n.id} style={[styles.tableRow, index === noticias.length - 1 && styles.lastRow]}>
                  <Text style={[styles.cell, { flex: 2 }]} numberOfLines={1}>{n.titulo}</Text>
                  <Text style={[styles.cell, { flex: 1 }]} numberOfLines={1}>{n.autor}</Text>
                  <View style={[styles.cell, { flex: 1 }]}>
                    <Badge 
                      text={n.publicada ? 'Publicada' : 'Rascunho'} 
                      color={n.publicada ? 'green' : 'amber'} 
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        );

      case 'usuarios':
        return (
          <View>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Usuários</Text>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>+ Novo</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 1.5 }]}>NOME</Text>
                <Text style={[styles.headCell, { flex: 2 }]}>E-MAIL</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>PERFIL</Text>
                <Text style={[styles.headCell, { flex: 0.8 }]}>UF</Text>
                <Text style={[styles.headCell, { flex: 0.8 }]}>AÇÕES</Text>
              </View>
              {USUARIOS.map((u, index) => (
                <View key={u.id} style={[styles.tableRow, index === USUARIOS.length - 1 && styles.lastRow]}>
                  <Text style={[styles.cell, { flex: 1.5 }]} numberOfLines={1}>{u.nome}</Text>
                  <Text style={[styles.cell, { flex: 2, color: colors.textSecondary }]} numberOfLines={1}>{u.email}</Text>
                  <View style={[styles.cell, { flex: 1 }]}>
                    <Badge text={u.perfil} color="blue" />
                  </View>
                  <Text style={[styles.cell, { flex: 0.8 }]}>{u.uf}</Text>
                  <TouchableOpacity style={[styles.cell, { flex: 0.8 }]}>
                    <Text style={styles.actionText}>Editar</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        );

      case 'noticias':
        return (
          <View>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Notícias</Text>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>+ Nova</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 2 }]}>TÍTULO</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>AUTOR</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>STATUS</Text>
                <Text style={[styles.headCell, { flex: 1.5 }]}>AÇÕES</Text>
              </View>
              {noticias.map((n, index) => (
                <View key={n.id} style={[styles.tableRow, index === noticias.length - 1 && styles.lastRow]}>
                  <Text style={[styles.cell, { flex: 2 }]} numberOfLines={1}>{n.titulo}</Text>
                  <Text style={[styles.cell, { flex: 1 }]} numberOfLines={1}>{n.autor}</Text>
                  <View style={[styles.cell, { flex: 1 }]}>
                    <Badge 
                      text={n.publicada ? 'Publicada' : 'Rascunho'} 
                      color={n.publicada ? 'green' : 'amber'} 
                    />
                  </View>
                  <View style={[styles.cell, { flex: 1.5, flexDirection: 'row', gap: 4 }]}>
                    <TouchableOpacity style={styles.miniButton}>
                      <Text style={styles.miniButtonText}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.miniButton, { backgroundColor: colors.danger }]}>
                      <Text style={[styles.miniButtonText, { color: '#fff' }]}>Del</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );

      case 'tags':
        return (
          <View>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Tags</Text>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>+ Nova</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 2 }]}>TAG</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>NOTÍCIAS</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>AÇÕES</Text>
              </View>
              {TAGS.map((t, index) => (
                <View key={t} style={[styles.tableRow, index === TAGS.length - 1 && styles.lastRow]}>
                  <View style={[styles.cell, { flex: 2 }]}>
                    <Badge text={t} color="blue" />
                  </View>
                  <Text style={[styles.cell, { flex: 1 }]}>{noticias.filter(n => n.tag === t).length}</Text>
                  <TouchableOpacity style={[styles.cell, { flex: 1 }]}>
                    <Text style={styles.actionText}>Editar</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        );

      case 'cidades':
        return (
          <View>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Cidades</Text>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>+ Nova</Text>
              </TouchableOpacity>
            </View>
            
            <View style={[styles.formCard, { marginBottom: 12 }]}>
              <FormInput label="Nome da cidade" placeholder="Ex: Campinas" />
              <View style={styles.formGroup}>
                <Text style={styles.label}>UF</Text>
                <View style={styles.ufContainer}>
                  {['SP', 'RJ', 'MG', 'DF', 'AM'].map(uf => (
                    <TouchableOpacity key={uf} style={styles.ufChip}>
                      <Text style={styles.ufText}>{uf}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>Salvar</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 2 }]}>CIDADE</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>UF</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>AÇÕES</Text>
              </View>
              {[
                { cidade: 'São Paulo', uf: 'SP' },
                { cidade: 'Rio de Janeiro', uf: 'RJ' },
                { cidade: 'Brasília', uf: 'DF' },
                { cidade: 'Manaus', uf: 'AM' },
              ].map((c, index, arr) => (
                <View key={c.cidade} style={[styles.tableRow, index === arr.length - 1 && styles.lastRow]}>
                  <Text style={[styles.cell, { flex: 2 }]}>{c.cidade}</Text>
                  <Text style={[styles.cell, { flex: 1 }]}>{c.uf}</Text>
                  <TouchableOpacity style={[styles.cell, { flex: 1 }]}>
                    <Text style={styles.actionText}>Editar</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        );

      case 'perfis':
        return (
          <View>
            <Text style={styles.headerTitle}>Perfis de acesso</Text>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 1 }]}>PERFIL</Text>
                <Text style={[styles.headCell, { flex: 2 }]}>PERMISSÕES</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>USUÁRIOS</Text>
              </View>
              {[
                { perfil: 'Leitor', permissoes: 'Ler, comentar', usuarios: 1, color: 'green' },
                { perfil: 'Autor', permissoes: 'Escrever, editar próprias', usuarios: 2, color: 'blue' },
                { perfil: 'Editor', permissoes: 'Publicar, editar qualquer', usuarios: 1, color: 'amber' },
                { perfil: 'SuperAdmin', permissoes: 'Tudo', usuarios: 1, color: 'red' },
              ].map((p, index, arr) => (
                <View key={p.perfil} style={[styles.tableRow, index === arr.length - 1 && styles.lastRow]}>
                  <View style={[styles.cell, { flex: 1 }]}>
                    <Badge text={p.perfil} color={p.color} />
                  </View>
                  <Text style={[styles.cell, { flex: 2 }]}>{p.permissoes}</Text>
                  <Text style={[styles.cell, { flex: 1 }]}>{p.usuarios}</Text>
                </View>
              ))}
            </View>
          </View>
        );

      case 'uf':
        return (
          <View>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Unidades Federativas</Text>
              <TouchableOpacity style={styles.smallButton}>
                <Text style={styles.smallButtonText}>+ Nova</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 1 }]}>SIGLA</Text>
                <Text style={[styles.headCell, { flex: 2 }]}>NOME</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>CIDADES</Text>
              </View>
              {[
                { sigla: 'SP', nome: 'São Paulo', cidades: 2 },
                { sigla: 'RJ', nome: 'Rio de Janeiro', cidades: 1 },
                { sigla: 'DF', nome: 'Distrito Federal', cidades: 1 },
                { sigla: 'AM', nome: 'Amazonas', cidades: 1 },
                { sigla: 'MG', nome: 'Minas Gerais', cidades: 0 },
                { sigla: 'RS', nome: 'Rio Grande do Sul', cidades: 0 },
              ].map((u, index, arr) => (
                <View key={u.sigla} style={[styles.tableRow, index === arr.length - 1 && styles.lastRow]}>
                  <Text style={[styles.cell, { flex: 1 }]}>{u.sigla}</Text>
                  <Text style={[styles.cell, { flex: 2 }]}>{u.nome}</Text>
                  <Text style={[styles.cell, { flex: 1 }]}>{u.cidades}</Text>
                </View>
              ))}
            </View>
          </View>
        );

      case 'comentarios':
        return (
          <View>
            <Text style={styles.headerTitle}>Gerenciar comentários</Text>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeadRow}>
                <Text style={[styles.headCell, { flex: 1 }]}>AUTOR</Text>
                <Text style={[styles.headCell, { flex: 2 }]}>COMENTÁRIO</Text>
                <Text style={[styles.headCell, { flex: 1.5 }]}>NOTÍCIA</Text>
                <Text style={[styles.headCell, { flex: 1 }]}>AÇÕES</Text>
              </View>
              {comentarios.map((c, index) => {
                const n = noticias.find(x => x.id === c.noticiaId);
                return (
                  <View key={c.id} style={[styles.tableRow, index === comentarios.length - 1 && styles.lastRow]}>
                    <Text style={[styles.cell, { flex: 1 }]} numberOfLines={1}>{c.autor}</Text>
                    <Text style={[styles.cell, { flex: 2 }]} numberOfLines={2}>{c.texto}</Text>
                    <Text style={[styles.cell, { flex: 1.5, fontSize: 11, color: colors.textSecondary }]} numberOfLines={1}>
                      {n ? n.titulo.substring(0, 30) + '...' : '-'}
                    </Text>
                    <TouchableOpacity 
                      style={[styles.cell, { flex: 1 }]}
                      onPress={() => deleteComment(c.id)}
                    >
                      <Text style={[styles.actionText, { color: colors.danger }]}>Excluir</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  tableCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    overflow: 'hidden',
  },
  tableHead: {
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
  },
  tableHeadTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  tableHeadRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
  },
  headCell: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  cell: {
    fontSize: 13,
    color: colors.textPrimary,
  },
  actionText: {
    fontSize: 12,
    color: colors.primary,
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
  miniButton: {
    borderWidth: 0.5,
    borderColor: colors.borderSecondary,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  miniButtonText: {
    fontSize: 11,
    color: colors.textPrimary,
  },
  formCard: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 20,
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
    flexWrap: 'wrap',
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
});