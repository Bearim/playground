import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Heart } from './Decor';
import { colors } from './theme';

const TINTS = [colors.heart, '#f2b3c6', colors.ink, '#f6c9a8'];

/** Small hearts that drift slowly up the whole screen, behind nothing, above everything. */
export function FloatingHearts({ width, height, count = 9 }: { width: number; height: number; count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i + 0.5) / count) * width + (Math.random() - 0.5) * 30,
        size: 12 + Math.random() * 16,
        duration: 9000 + Math.random() * 7000,
        delay: Math.random() * 8000,
        sway: 12 + Math.random() * 18,
        tint: TINTS[i % TINTS.length],
      })),
    [count, width],
  );

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {hearts.map((h, i) => (
        <Floater key={i} {...h} height={height} />
      ))}
    </View>
  );
}

function Floater({
  x,
  size,
  duration,
  delay,
  sway,
  tint,
  height,
}: {
  x: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  tint: string;
  height: number;
}) {
  const t = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(t, { toValue: 1, duration, delay, easing: Easing.linear, useNativeDriver: true }),
    );
    loop.start();
    return () => loop.stop();
  }, [t, duration, delay]);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: x,
        top: 0,
        opacity: t.interpolate({ inputRange: [0, 0.15, 0.8, 1], outputRange: [0, 0.55, 0.45, 0] }),
        transform: [
          { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [height + 20, -60] }) },
          { translateX: t.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, sway, 0, -sway, 0] }) },
          { rotate: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: ['-12deg', '12deg', '-12deg'] }) },
        ],
      }}
    >
      <Heart size={size} color={tint} />
    </Animated.View>
  );
}

/** A one-off burst of hearts flying out from a point. Remount with a new `key` to replay. */
export function HeartBurst({ x, y, count = 16 }: { x: number; y: number; count?: number }) {
  const t = useRef(new Animated.Value(0)).current;
  const parts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 90 + Math.random() * 130;
        return {
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 60,
          size: 16 + Math.random() * 20,
          tint: TINTS[i % TINTS.length],
        };
      }),
    [count],
  );

  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 1400, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [t]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {parts.map((p, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: x - p.size / 2,
            top: y - p.size / 2,
            opacity: t.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
            transform: [
              { translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, p.dx] }) },
              { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, p.dy] }) },
              { scale: t.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.2, 1.2, 0.9] }) },
            ],
          }}
        >
          <Heart size={p.size} color={p.tint} />
        </Animated.View>
      ))}
    </View>
  );
}
