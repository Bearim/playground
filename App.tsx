import { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useFonts, Caveat_500Medium, Caveat_700Bold } from '@expo-google-fonts/caveat';

import { Brush, Bun, DoodleHeart, Heart, Sprig, Thread } from './src/Decor';
import { FloatingHearts, HeartBurst } from './src/FloatingHearts';
import { PhotoSlide, slides, title } from './src/slides';
import { Stamp } from './src/Stamp';
import { colors, fonts } from './src/theme';

const PAGES = slides.length + 1; // title page + photo pages

export default function App() {
  const { width: W, height: H } = useWindowDimensions();
  const [loaded] = useFonts({ Caveat_500Medium, Caveat_700Bold });
  const scrollX = useRef(new Animated.Value(0)).current;
  const [burst, setBurst] = useState(0);

  if (!loaded) return <View style={styles.root} />;

  return (
    <View style={styles.root}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: true,
        })}
      >
        <TitlePage W={W} H={H} scrollX={scrollX} />
        {slides.map((slide, i) => (
          <PhotoPage
            key={slide.num}
            slide={slide}
            index={i + 1}
            W={W}
            H={H}
            scrollX={scrollX}
            isLast={i === slides.length - 1}
            onOrder={() => setBurst((n) => n + 1)}
            ordered={burst > 0}
          />
        ))}
      </Animated.ScrollView>

      <FloatingHearts width={W} height={H} />
      {burst > 0 && <HeartBurst key={burst} x={W / 2} y={H * 0.84} />}
      <Dots W={W} scrollX={scrollX} />
      <StatusBar style="dark" />
    </View>
  );
}

/** Values that animate as page `index` slides in from the right and out to the left. */
function usePageMotion(scrollX: Animated.Value, index: number, W: number) {
  const inputRange = [(index - 1) * W, index * W, (index + 1) * W];
  const at = (outputRange: number[] | string[]) =>
    scrollX.interpolate({ inputRange, outputRange: outputRange as number[], extrapolate: 'clamp' });
  return at;
}

function TitlePage({ W, H, scrollX }: { W: number; H: number; scrollX: Animated.Value }) {
  const at = usePageMotion(scrollX, 0, W);
  const wobble = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(wobble, { toValue: 1, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(wobble, { toValue: 0, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [wobble]);

  return (
    <View style={{ width: W, height: H }}>
      {/* pastel strip with a brush stroke, like a torn piece of coloured paper */}
      <Animated.View
        style={[styles.strip, { right: 0, width: W * 0.24, opacity: at([1, 1, 0]) }]}
      >
        <View style={{ position: 'absolute', top: H * 0.3, left: -W * 0.02 }}>
          <Brush width={W * 0.24} height={H * 0.5} />
        </View>
      </Animated.View>

      <View style={{ position: 'absolute', top: H * 0.08, left: W * 0.08 }}>
        <Text style={styles.note}>kiryl{'\n'}+{'\n'}darya</Text>
      </View>
      <View style={{ position: 'absolute', top: H * 0.1, left: W * 0.3, transform: [{ rotate: '12deg' }] }}>
        <Thread size={W * 0.4} />
      </View>

      <Animated.View
        style={{
          position: 'absolute',
          top: H * 0.25,
          left: 0,
          width: W * 0.78,
          alignItems: 'center',
          transform: [
            { translateX: at([0, 0, -W * 0.25]) },
            { translateY: wobble.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) },
            { rotate: wobble.interpolate({ inputRange: [0, 1], outputRange: ['-4deg', '4deg'] }) },
          ],
        }}
      >
        <Bun size={W * 0.5} />
      </Animated.View>

      <View style={{ position: 'absolute', top: H * 0.2, left: W * 0.56, transform: [{ rotate: '14deg' }] }}>
        <DoodleHeart size={38} />
      </View>
      <View style={{ position: 'absolute', top: H * 0.27, left: W * 0.1, transform: [{ rotate: '-18deg' }] }}>
        <DoodleHeart size={26} color={colors.heart} />
      </View>

      <Animated.View
        style={{
          position: 'absolute',
          top: H * 0.52,
          left: W * 0.08,
          width: W * 0.7,
          opacity: at([1, 1, 0]),
          transform: [{ translateX: at([0, 0, -W * 0.1]) }],
        }}
      >
        <Text style={[styles.title, { fontSize: Math.min(46, W * 0.115) }]}>{title}</Text>
      </Animated.View>

      <View style={{ position: 'absolute', bottom: H * 0.1, left: -W * 0.06, transform: [{ rotate: '-20deg' }] }}>
        <Sprig size={W * 0.5} />
      </View>

      <Animated.View
        style={{
          position: 'absolute',
          bottom: H * 0.15,
          right: W * 0.3,
          transform: [{ translateX: wobble.interpolate({ inputRange: [0, 1], outputRange: [0, 10] }) }],
        }}
      >
        <Text style={styles.hint}>листай →</Text>
      </Animated.View>
    </View>
  );
}

function PhotoPage({
  slide,
  index,
  W,
  H,
  scrollX,
  isLast,
  onOrder,
  ordered,
}: {
  slide: PhotoSlide;
  index: number;
  W: number;
  H: number;
  scrollX: Animated.Value;
  isLast: boolean;
  onOrder: () => void;
  ordered: boolean;
}) {
  const at = usePageMotion(scrollX, index, W);
  const left = slide.side === 'left';

  // The stamp keeps the photos' 4:5 shape and leaves room for the caption below.
  const stampW = Math.min(W * 0.78, (H * 0.48) / 1.27);
  const stampH = stampW * 1.27;
  const stampTop = H * 0.13;
  const stampLeft = left ? W * 0.08 : W * 0.92 - stampW;
  const captionTop = stampTop + stampH + H * 0.035;

  return (
    <View style={{ width: W, height: H }}>
      {/* decorations drift at their own speed, which gives the pages some depth */}
      <Animated.View
        style={{
          position: 'absolute',
          top: left ? H * 0.5 : H * 0.03,
          left: left ? W * 0.62 : -W * 0.08,
          transform: [{ translateX: at([W * 0.5, 0, -W * 0.5]) }, { rotate: left ? '25deg' : '-30deg' }],
        }}
      >
        <Sprig size={W * 0.48} />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute',
          top: left ? H * 0.06 : H * 0.42,
          left: left ? W * 0.8 : W * 0.02,
          transform: [{ translateX: at([W * 0.8, 0, -W * 0.8]) }, { rotate: left ? '8deg' : '-10deg' }],
        }}
      >
        <Brush
          width={W * 0.16}
          height={H * 0.3}
          color={index % 2 ? colors.pink : colors.mint}
          opacity={0.7}
        />
      </Animated.View>
      <View style={{ position: 'absolute', top: captionTop - 30, left: left ? W * 0.5 : W * 0.05, opacity: 0.8 }}>
        <Thread size={W * 0.42} />
      </View>

      <Animated.View
        style={{
          position: 'absolute',
          top: stampTop,
          left: stampLeft,
          transform: [
            { translateX: at([W * 0.18, 0, -W * 0.18]) },
            { rotate: at([`${slide.tilt + 9}deg`, `${slide.tilt}deg`, `${slide.tilt - 9}deg`]) },
            { scale: at([0.86, 1, 0.86]) },
          ],
        }}
      >
        <Stamp source={slide.photo} width={stampW} height={stampH} />
        <Text style={[styles.num, left ? { right: -34, bottom: -4 } : { left: -34, top: -6 }]}>{slide.num}</Text>
        <View style={{ position: 'absolute', ...(left ? { right: -16, top: -18 } : { left: -14, bottom: -14 }) }}>
          <Heart size={34} />
        </View>
      </Animated.View>

      <Animated.View
        style={{
          position: 'absolute',
          top: captionTop,
          left: W * 0.09,
          width: W * 0.82,
          opacity: at([0, 1, 0]),
          transform: [{ translateY: at([36, 0, 36]) }],
        }}
      >
        <Text style={[styles.caption, { textAlign: left ? 'left' : 'right', fontSize: Math.min(34, W * 0.085) }]}>
          {slide.text}
        </Text>

        {isLast && (
          <View style={{ alignItems: 'center', marginTop: H * 0.025 }}>
            <Pressable
              onPress={onOrder}
              style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: 0.95 }, { rotate: '-2deg' }] }]}
            >
              <Text style={styles.buttonText}>{ordered ? 'ура! люблю тебя ♥' : 'заказываем! 🍕'}</Text>
            </Pressable>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

function Dots({ W, scrollX }: { W: number; scrollX: Animated.Value }) {
  return (
    <View pointerEvents="none" style={styles.dots}>
      {Array.from({ length: PAGES }, (_, i) => {
        const inputRange = [(i - 1) * W, i * W, (i + 1) * W];
        return (
          <Animated.View
            key={i}
            style={{
              marginHorizontal: 5,
              opacity: scrollX.interpolate({ inputRange, outputRange: [0.3, 1, 0.3], extrapolate: 'clamp' }),
              transform: [
                { scale: scrollX.interpolate({ inputRange, outputRange: [0.7, 1.35, 0.7], extrapolate: 'clamp' }) },
              ],
            }}
          >
            <Heart size={13} color={colors.ink} />
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  strip: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: colors.mint,
  },
  title: {
    fontFamily: fonts.bold,
    color: colors.ink,
    lineHeight: 50,
  },
  note: {
    fontFamily: fonts.regular,
    fontSize: 22,
    lineHeight: 22,
    color: colors.ink,
  },
  hint: {
    fontFamily: fonts.regular,
    fontSize: 24,
    color: colors.ink,
    opacity: 0.8,
  },
  num: {
    position: 'absolute',
    fontFamily: fonts.regular,
    fontSize: 22,
    color: colors.ink,
  },
  caption: {
    fontFamily: fonts.bold,
    color: colors.ink,
    lineHeight: 37,
  },
  button: {
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 26,
    backgroundColor: '#fbf6ec',
    transform: [{ rotate: '-2deg' }],
  },
  buttonText: {
    fontFamily: fonts.bold,
    fontSize: 26,
    color: colors.ink,
  },
  dots: {
    position: 'absolute',
    bottom: 34,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
