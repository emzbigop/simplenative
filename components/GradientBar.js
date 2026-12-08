import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../theme';

// A thin horizontal bar filled `fraction` (0–1) of the way with the headline gradient.
// Tiny non-zero values still get a visible sliver; zero stays empty.
export default function GradientBar({ fraction, style }) {
  const width = `${Math.min(Math.max(fraction, 0.02), 1) * 100}%`;
  return (
    <View style={[styles.track, style]}>
      {fraction > 0 && (
        <LinearGradient
          colors={gradients.headline}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width }]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
});
