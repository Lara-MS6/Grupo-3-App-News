import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const badgeStyles = {
  blue: colors.badgeBlue,
  green: colors.badgeGreen,
  amber: colors.badgeAmber,
  red: colors.badgeRed,
};

export default function Badge({ text, color = 'blue' }) {
  const style = badgeStyles[color] || badgeStyles.blue;
  
  return (
    <View style={[styles.container, { backgroundColor: style.bg }]}>
      <Text style={[styles.text, { color: style.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '500',
  },
});