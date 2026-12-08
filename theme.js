// A dark, cinematic look inspired by the Apple Vision Pro page on apple.com:
// full-bleed photography, frosted glass panels and gradient headlines.
import {
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';

export const fontAssets = {
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  InstrumentSerif_400Regular_Italic,
};

export const fonts = {
  light: 'Outfit_300Light',
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
  serifItalic: 'InstrumentSerif_400Regular_Italic',
};

export const colors = {
  background: '#000000',
  surface: '#161617',
  surfaceRaised: '#1d1d1f',
  text: '#f5f5f7',
  secondaryText: '#a1a1a6',
  tertiaryText: '#6e6e73',
  accent: '#2997ff',
  separator: 'rgba(255,255,255,0.12)',
  glassBorder: 'rgba(255,255,255,0.18)',
  error: '#ff6961',
};

// The warm-to-cool sweep used for headline highlights.
export const gradients = {
  headline: ['#ffb38a', '#ff6ec4', '#a27bff'],
  heroFade: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)', '#000000'],
};

export const type = {
  eyebrow: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.secondaryText,
    textTransform: 'uppercase',
    letterSpacing: 2.4,
  },
  headline: {
    fontFamily: fonts.semibold,
    fontSize: 46,
    lineHeight: 50,
    color: colors.text,
    letterSpacing: -1.2,
  },
  accentHeadline: {
    fontFamily: fonts.serifItalic,
    fontSize: 52,
    lineHeight: 58,
    letterSpacing: -0.5,
  },
  subhead: {
    fontFamily: fonts.light,
    fontSize: 19,
    lineHeight: 27,
    color: colors.secondaryText,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 17,
    color: colors.text,
  },
  sectionEyebrow: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.tertiaryText,
    textTransform: 'uppercase',
    letterSpacing: 2.4,
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: 34,
    color: colors.text,
    letterSpacing: -0.8,
    marginTop: 6,
    marginBottom: 20,
  },
};

// Unsplash photos, sized for phones. `credit` is the photographer.
function unsplash(id, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`;
}

export const photos = {
  neonSoftServe: { uri: unsplash('1723341500670-7af0963c0cda'), credit: 'Daniel Akselrod' },
  strawberryCone: { uri: unsplash('1497034825429-c343d7c6a68f'), credit: 'Ian Dooley' },
  pistachio: { uri: unsplash('1782861162217-a69b974cacb6'), credit: 'Crystal Stone' },
  sprinkles: { uri: unsplash('1629385701021-fcd568a743e8'), credit: 'Courtney Cook' },
  steamingCup: { uri: unsplash('1647919234555-3d06e2c923f4'), credit: 'Pariwat Pannium' },
  espressoPour: { uri: unsplash('1475296204602-08d15839e95f'), credit: 'GC Libraries Creative Tech Lab' },
  beansCup: { uri: unsplash('1610632380989-680fe40816c6'), credit: 'Ante Samarzija' },
  latteArt: { uri: unsplash('1497636577773-f1231844b336'), credit: 'Nathan Dumlao' },
};
