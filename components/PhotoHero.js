import React, { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurTargetView } from 'expo-blur';
import GradientText from './GradientText';
import { colors, fonts, gradients, type } from '../theme';

// A full-bleed photo that fades to black, with the headline set over it.
// `children` can be a function that receives the blur target ref so glass
// panels inside the hero can blur the photo on Android too.
export default function PhotoHero({
  photo,
  eyebrow,
  title,
  accent,
  subhead,
  titleStyle,
  style,
  contentStyle,
  children,
}) {
  const blurTarget = useRef(null);

  return (
    <View style={[styles.hero, style]}>
      <BlurTargetView ref={blurTarget} style={StyleSheet.absoluteFill}>
        <Image
          source={{ uri: photo.uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={600}
        />
        <LinearGradient
          colors={gradients.heroFade}
          locations={[0.2, 0.55, 0.92]}
          style={StyleSheet.absoluteFill}
        />
      </BlurTargetView>

      <View style={[styles.content, contentStyle]}>
        {eyebrow && <Text style={type.eyebrow}>{eyebrow}</Text>}
        {title && <Text style={[type.headline, styles.center, styles.title, titleStyle]}>{title}</Text>}
        {accent && <GradientText style={[type.accentHeadline, styles.center]}>{accent}</GradientText>}
        {subhead && <Text style={[type.subhead, styles.center, styles.subhead]}>{subhead}</Text>}
        {typeof children === 'function' ? children(blurTarget) : children}
        <Text style={styles.credit}>Photo by {photo.credit} on Unsplash</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  center: {
    textAlign: 'center',
  },
  title: {
    marginTop: 12,
  },
  subhead: {
    marginTop: 14,
    maxWidth: 330,
  },
  credit: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.tertiaryText,
    marginTop: 28,
  },
});
