import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

export default function Sidebar({ items, activeTab, onTabChange, onLogout }) {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.item, activeTab === item.id && styles.activeItem]}
            onPress={() => onTabChange(item.id)}
          >
            <Text style={[styles.text, activeTab === item.id && styles.activeText]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
        <View style={styles.divider} />
        <TouchableOpacity style={styles.item} onPress={onLogout}>
          <Text style={[styles.text, { color: colors.textSecondary }]}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bgPrimary,
    borderWidth: 0.5,
    borderColor: colors.borderTertiary,
    borderRadius: 12,
    padding: 12,
    width: 200,
  },
  item: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 2,
  },
  activeItem: {
    backgroundColor: colors.badgeBlue.bg,
  },
  text: {
    fontSize: 13,
    color: colors.textPrimary,
  },
  activeText: {
    color: colors.badgeBlue.text,
    fontWeight: '500',
  },
  divider: {
    height: 0.5,
    backgroundColor: colors.borderTertiary,
    marginVertical: 8,
  },
});