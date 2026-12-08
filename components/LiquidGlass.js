import React, { useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  GlassContainer,
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from 'expo-glass-effect';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts } from '../theme';

// Apple's real Liquid Glass needs iOS 26. Everywhere else we draw a lookalike.
const nativeLiquidGlass =
  Platform.OS === 'ios' && isGlassEffectAPIAvailable() && isLiquidGlassAvailable();

// Wrap neighboring liquid glass buttons in this so that, on iOS 26, their
// shapes melt into each other where they meet (like the WWDC25 artwork).
export function LiquidGlassGroup({ spacing = 24, style, children }) {
  if (nativeLiquidGlass) {
    return (
      <GlassContainer spacing={spacing} style={style}>
        {children}
      </GlassContainer>
    );
  }
  return <View style={style}>{children}</View>;
}

export function LiquidGlassButton({ title, onPress, disabled, prominent, blurTarget, style }) {
  const scale = useRef(new Animated.Value(1)).current;

  function springTo(value) {
    Animated.spring(scale, { toValue: value, useNativeDriver: true, speed: 40, bounciness: 10 }).start();
  }

  const label = <Text style={[styles.label, prominent && styles.labelProminent]}>{title}</Text>;

  if (nativeLiquidGlass) {
    // Apple advises against lowering opacity on real glass, so dim only the label.
    return (
      <GlassView
        glassEffectStyle="clear"
        isInteractive
        style={[styles.shape, style]}
      >
        <Pressable onPress={onPress} disabled={disabled} style={[styles.hitArea, disabled && styles.disabled]}>
          {label}
        </Pressable>
      </GlassView>
    );
  }

  return (
    <Animated.View style={[styles.shadow, disabled && styles.disabled, { transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        onPressIn={() => springTo(0.95)}
        onPressOut={() => springTo(1)}
      >
        <View style={styles.body}>
          <BlurView
            intensity={20}
            tint="default"
            blurTarget={blurTarget}
            blurMethod="dimezisBlurViewSdk31Plus"
            style={StyleSheet.absoluteFill}
          />
          <View
            style={[StyleSheet.absoluteFill, { backgroundColor: prominent ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)' }]}
          />
          {/* Light catching the top curve of the glass... */}
          <LinearGradient
            colors={['rgba(255,255,255,0.22)', 'rgba(255,255,255,0)']}
            style={styles.sheen}
          />
          {/* ...and refracting back out along the bottom edge. */}
          <LinearGradient
            colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.12)']}
            style={styles.glow}
          />
          {/* The bright, uneven rim is what sells the "thick glass" look. */}
          <View pointerEvents="none" style={styles.rim} />
          <View style={styles.hitArea}>{label}</View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const RADIUS = 980;

const styles = StyleSheet.create({
  shape: {
    borderRadius: RADIUS,
  },
  hitArea: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    borderRadius: RADIUS,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  rim: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: RADIUS,
    borderWidth: 1,
    borderTopWidth: 1.5,
    borderTopColor: 'rgba(255,255,255,0.85)',
    borderLeftColor: 'rgba(255,255,255,0.45)',
    borderRightColor: 'rgba(255,255,255,0.3)',
    borderBottomColor: 'rgba(255,255,255,0.5)',
  },
  body: {
    borderRadius: RADIUS,
    overflow: 'hidden',
  },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  glow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '35%',
  },
  label: {
    color: '#fff',
    fontFamily: fonts.medium,
    fontSize: 17,
  },
  labelProminent: {
    fontFamily: fonts.semibold,
  },
  disabled: {
    opacity: 0.6,
  },
});
