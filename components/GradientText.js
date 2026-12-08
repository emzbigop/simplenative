import React from 'react';
import { Platform, Text } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../theme';

// Text filled with a gradient, like the headline highlights on apple.com.
// Masked views don't render on web, so web falls back to a solid color.
export default function GradientText({ style, children, colors = gradients.headline }) {
  if (Platform.OS === 'web') {
    return <Text style={[style, { color: colors[1] }]}>{children}</Text>;
  }

  return (
    <MaskedView maskElement={<Text style={style}>{children}</Text>}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[style, { opacity: 0 }]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
}
