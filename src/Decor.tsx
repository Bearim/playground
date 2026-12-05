import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';
import { colors } from './theme';

type Props = { size: number; color?: string; opacity?: number };

const HEART =
  'M50 88 C20 62 5 45 5 28 C5 14 16 5 28 5 C38 5 46 11 50 20 C54 11 62 5 72 5 C84 5 95 14 95 28 C95 45 80 62 50 88Z';

export function Heart({ size, color = colors.heart, opacity = 1 }: Props) {
  return (
    <Svg width={size} height={size * 0.92} viewBox="0 0 100 92" opacity={opacity}>
      <Path d={HEART} fill={color} />
    </Svg>
  );
}

/** Heart drawn as a wobbly pen outline, like a doodle in a notebook. */
export function DoodleHeart({ size, color = colors.ink, opacity = 1 }: Props) {
  return (
    <Svg width={size} height={size * 0.92} viewBox="0 0 100 92" opacity={opacity}>
      <Path
        d="M50 86 C22 63 7 46 7 29 C7 15 17 7 28 7 C38 7 46 13 51 23 C54 12 63 6 73 7 C85 8 94 16 93 30 C92 46 78 62 50 86 M46 80 C60 70 74 58 82 46"
        fill="none"
        stroke={color}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** A pressed, faded sprig with three leaves. */
export function Sprig({ size, color = colors.leaf, opacity = 0.55 }: Props) {
  const leaf = 'M0 0 C28 -26 78 -26 108 0 C78 26 28 26 0 0Z';
  return (
    <Svg width={size} height={size * 0.8} viewBox="0 0 260 208" opacity={opacity}>
      <Path d="M10 104 L120 104" stroke={color} strokeWidth={3} strokeLinecap="round" />
      {[
        { t: 'translate(120 104) rotate(-42)' },
        { t: 'translate(128 104)' },
        { t: 'translate(120 104) rotate(42)' },
      ].map((l) => (
        <G key={l.t} transform={l.t}>
          <Path d={leaf} fill={color} />
          <Path d="M0 0 L104 0" stroke={colors.paper} strokeWidth={1.5} opacity={0.7} />
        </G>
      ))}
    </Svg>
  );
}

/** A fat pastel brush stroke. */
export function Brush({
  width,
  height,
  color = colors.pink,
  opacity = 0.85,
}: {
  width: number;
  height: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 120 420" preserveAspectRatio="none" opacity={opacity}>
      <Path
        d="M38 40 C78 120 88 250 66 380"
        fill="none"
        stroke={color}
        strokeWidth={50}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** A loose thread lying on the paper. */
export function Thread({ size, color = colors.thread }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Path
        d="M20 60 C50 10 150 20 150 90 C150 150 60 170 50 110 C44 70 110 60 120 100 C128 140 170 150 190 190"
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** The bun herself. */
export function Bun({ size }: { size: number }) {
  const line = '#b97f45';
  return (
    <Svg width={size} height={size * 0.8} viewBox="0 0 200 160">
      <Ellipse cx={100} cy={148} rx={70} ry={7} fill="#000" opacity={0.06} />
      <Path
        d="M18 104 C14 54 56 18 100 18 C144 18 186 54 182 104 C180 132 150 144 100 144 C50 144 20 132 18 104Z"
        fill="#efc388"
        stroke={line}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <Path d="M36 84 C44 48 70 30 100 30" fill="none" stroke="#f9dcae" strokeWidth={9} strokeLinecap="round" />
      <Path
        d="M100 20 C84 34 84 50 100 56 C118 62 122 44 108 40"
        fill="none"
        stroke={line}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Path d="M58 34 C52 50 56 62 66 68" fill="none" stroke={line} strokeWidth={3.5} strokeLinecap="round" />
      <Path d="M142 34 C148 50 144 62 134 68" fill="none" stroke={line} strokeWidth={3.5} strokeLinecap="round" />
      <Circle cx={74} cy={96} r={6} fill="#5b3a1c" />
      <Circle cx={126} cy={96} r={6} fill="#5b3a1c" />
      <Circle cx={76} cy={94} r={2} fill="#fff" />
      <Circle cx={128} cy={94} r={2} fill="#fff" />
      <Path d="M90 106 C96 114 104 114 110 106" fill="none" stroke="#5b3a1c" strokeWidth={4} strokeLinecap="round" />
      <Ellipse cx={56} cy={110} rx={11} ry={7} fill="#f29bb0" opacity={0.7} />
      <Ellipse cx={144} cy={110} rx={11} ry={7} fill="#f29bb0" opacity={0.7} />
    </Svg>
  );
}
