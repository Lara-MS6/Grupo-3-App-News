import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

export default function DataTable({ headers, data, renderRow }) {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={styles.headerRow}>
            {headers.map((h, i) => (
              <Text key={i} style={[styles.headerCell, { width: h.width || 100 }]}>{h.label}</Text>
            ))}
          </View>
          {data.map((item, index) => (
            <View key={index} style={[styles.row, index === data.length - 1 && styles.lastRow]}>
              {renderRow(item)}
            </View>
          ))}
        </View>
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
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  headerCell: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.borderTertiary,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
});