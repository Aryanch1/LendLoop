import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { palette } from './theme';
/**
 * LendLoop mark: a loop ring that closes as fill goes from 0 to 1.
 * Also the refresh motif: while a refresh runs the ring closes, and
 * when the data returns the loop is complete.
 */
export function LoopMark({ size = 44, fill = 0 }: { size?: number; fill?: number }) {
  const level = Math.min(1, Math.max(0, fill));
  const r = 17;
  const circumference = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Circle cx={24} cy={24} r={r} fill="none" stroke={palette.tealSoft} strokeWidth={5} />
        <Circle cx={24} cy={24} r={r} fill="none" stroke={palette.coral} strokeWidth={5} strokeLinecap="round"
          strokeDasharray={String(circumference * Math.max(0.06, level)) + ' ' + String(circumference)}
          transform="rotate(-90 24 24)" />
        <Path d="M19 24 L23 28 L30 20" fill="none" stroke={palette.teal} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + level * 0.65} />
      </Svg>
    </View>
  );
}
export const BasketMark = LoopMark;
export const RadarMark = LoopMark;
export const SproutMark = LoopMark;
