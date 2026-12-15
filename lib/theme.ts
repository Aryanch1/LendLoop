import { useWindowDimensions } from 'react-native';
/**
 * LendLoop design tokens.
 * Identity: warm neighbourhood lending shelf. Cream ground #FFF8F0,
 * warm coral #E4572E primary, deep teal #0F766E secondary, ink
 * #292524. Display face Outfit (700/800) via @expo-google-fonts/outfit,
 * a family not used by the previous app. Deliberately unlike
 * FoodBridge (pine #14532D and marigold #F59E0B on #FFF7ED, Plus
 * Jakarta Sans, solid pine bottom dock, basket cards, basket filling
 * refresh): LendLoop uses TOP segmented tabs (Board | Loans | Write |
 * Settings), a card stack hero with a big typographic headline, 24px
 * cards, and a loop ring closing refresh motif.
 */
export const palette = {
  ground: '#FFF8F0', groundDeep: '#FFE8D6',
  paper: '#FFFFFF', surface: '#FFFFFF', surfaceSoft: '#FFE8D6',
  coral: '#E4572E', coralDeep: '#9A3412', coralSoft: '#FFE8D6',
  teal: '#0F766E', tealDeep: '#134E4A', tealSoft: '#CCFBF1',
  cream: '#FFF8F0', creamSoft: '#FFE8D6',
  ink: '#292524', inkSoft: '#57534E', inkLight: '#A8A29E',
  ok: '#0F766E', okSoft: '#CCFBF1', warn: '#9A3412', warnSoft: '#FFE8D6',
  error: '#B91C1C', errorSoft: '#FDE3E3', success: '#0F766E', successSoft: '#CCFBF1',
  body: '#44403C', muted: '#EDE0D4', line: 'rgba(228, 87, 46, 0.18)',
  glass: 'rgba(255, 255, 255, 0.78)', glassStrong: 'rgba(255, 255, 255, 0.95)',
  sheet: 'rgba(255, 255, 255, 0.98)', aurora: ['#FFF8F0', '#FFE8D6', '#CCFBF1'] as const,
  forest: '#E4572E', forestDeep: '#134E4A', forestSoft: '#CCFBF1',
  marigold: '#0F766E', marigoldDeep: '#134E4A', marigoldSoft: '#CCFBF1',
  aqua: '#0F766E', aquaDeep: '#134E4A', aquaSoft: '#CCFBF1',
  mist: '#FFE8D6', mistCard: '#FFFFFF', plum: '#E4572E', plumDeep: '#9A3412', plumSoft: '#FFE8D6',
  peach: '#E4572E', peachDeep: '#9A3412', peachSoft: '#FFE8D6',
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 24, sheet: 36, pill: 999, input: 22 } as const;
export const font = { display: 'Outfit_700Bold', displayHeavy: 'Outfit_800ExtraBold', bold: 'Outfit_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 36, lineHeight: 42, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 56, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#134E4A', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.13, shadowRadius: 22, elevation: 6 },
  glow: { shadowColor: '#E4572E', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.32, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#134E4A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.11, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 18, columns: 1, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 620, pad: 24, columns: 2, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 980, pad: 30, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1080, pad: 36, columns: 3, twoPane: true, display: type.displayWide };
}
