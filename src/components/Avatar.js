import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const avStyles = {
  avBlue: colors.avBlue,
  avGreen: colors.avGreen,
  avPurple: colors.avPurple,
  avRed: colors.avRed,
};

export default function Avatar({ initials, color = 'avBlue', onPress, size = 32 }) {
  const style = avStyles[color] || avStyles.avBlue;
  
  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress}>
      <View style={[
        styles.container, 
        { backgroundColor: style.bg, width: size, height: size, borderRadius: size / 2 }
      ]}>
        <Text style={[styles.text, { color: style.text, fontSize: size * 0.375 }]}>
          {initials}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '500',
  },
});