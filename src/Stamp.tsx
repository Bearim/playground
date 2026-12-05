import { Image, ImageSourcePropType, View } from 'react-native';
import { colors } from './theme';

const R = 6; // radius of each perforation notch

function notches(length: number) {
  const count = Math.max(4, Math.round(length / (R * 2.8)));
  const step = length / count;
  return Array.from({ length: count }, (_, i) => step * (i + 0.5));
}

/** A photo cut out like a postage stamp, with perforated edges. */
export function Stamp({
  source,
  width,
  height,
}: {
  source: ImageSourcePropType;
  width: number;
  height: number;
}) {
  const dot = {
    position: 'absolute' as const,
    width: R * 2,
    height: R * 2,
    borderRadius: R,
    backgroundColor: colors.paper,
  };
  return (
    <View style={{ width, height }}>
      <Image source={source} style={{ width, height }} resizeMode="cover" />
      {notches(width).map((x) => (
        <View key={`h${x}`} style={{ position: 'absolute', left: x - R, top: 0, height }}>
          <View style={[dot, { top: -R }]} />
          <View style={[dot, { top: height - R }]} />
        </View>
      ))}
      {notches(height).map((y) => (
        <View key={`v${y}`} style={{ position: 'absolute', top: y - R, left: 0, width }}>
          <View style={[dot, { left: -R }]} />
          <View style={[dot, { left: width - R }]} />
        </View>
      ))}
    </View>
  );
}
