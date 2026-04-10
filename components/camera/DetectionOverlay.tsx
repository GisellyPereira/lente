import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import type { BoundingBox } from '../../types';
import { Colors, Shadows } from '../../constants/design';

interface Props {
  bounds: BoundingBox;
  visible: boolean;
}

const CORNER_SIZE = 20;
const CORNER_THICKNESS = 2.5;

function Corner({ rotation }: { rotation: string }) {
  return (
    <View
      style={[
        styles.corner,
        { transform: [{ rotate: rotation }] },
      ]}
    >
      <View style={styles.cornerH} />
      <View style={styles.cornerV} />
    </View>
  );
}

export function DetectionOverlay({ bounds, visible }: Props) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.85);
  const glowOpacity = useSharedValue(0.5);

  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, { duration: 300 });
      scale.value = withSpring(1, { damping: 14, stiffness: 200 });
      glowOpacity.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.4, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      );
    } else {
      opacity.value = withTiming(0, { duration: 200 });
      scale.value = withTiming(0.85, { duration: 200 });
    }
  }, [visible, opacity, scale, glowOpacity]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        containerStyle,
        {
          top: bounds.top,
          left: bounds.left,
          width: bounds.width,
          height: bounds.height,
        },
      ]}
    >
      {/* Subtle full border */}
      <Animated.View style={[styles.subtleBorder, glowStyle]} />

      {/* Corner brackets */}
      <View style={[styles.cornerWrap, styles.topLeft]}>
        <Corner rotation="0deg" />
      </View>
      <View style={[styles.cornerWrap, styles.topRight]}>
        <Corner rotation="90deg" />
      </View>
      <View style={[styles.cornerWrap, styles.bottomRight]}>
        <Corner rotation="180deg" />
      </View>
      <View style={[styles.cornerWrap, styles.bottomLeft]}>
        <Corner rotation="270deg" />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
  },
  subtleBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1,
    borderColor: 'rgba(93,202,165,0.2)',
    borderRadius: 8,
  },
  cornerWrap: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
  },
  topLeft: { top: -1, left: -1 },
  topRight: { top: -1, right: -1 },
  bottomRight: { bottom: -1, right: -1 },
  bottomLeft: { bottom: -1, left: -1 },
  corner: {
    width: CORNER_SIZE,
    height: CORNER_SIZE,
  },
  cornerH: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: CORNER_SIZE,
    height: CORNER_THICKNESS,
    backgroundColor: Colors.accent,
    borderRadius: 1,
    ...Shadows.glow,
  },
  cornerV: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: CORNER_THICKNESS,
    height: CORNER_SIZE,
    backgroundColor: Colors.accent,
    borderRadius: 1,
    ...Shadows.glow,
  },
});
