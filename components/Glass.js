import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors } from '../theme';

// A frosted glass panel in the style of visionOS.
// On Android the blur only works when `blurTarget` points to a BlurTargetView
// wrapping whatever sits behind the panel; otherwise it is a translucent tint.
export default function Glass({ blurTarget, intensity = 45, style, children }) {
  return (
    <View style={[styles.glass, style]}>
      <BlurView
        intensity={intensity}
        tint="dark"
        blurTarget={blurTarget}
        blurMethod="dimezisBlurViewSdk31Plus"
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  glass: {
    overflow: 'hidden',
    borderRadius: 28,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
});
