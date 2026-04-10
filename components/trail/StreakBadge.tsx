import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import type { StreakData } from '../../types';
import { Colors, Typography, Radius, Shadows } from '../../constants/design';

interface Props {
  streak: StreakData;
}

export function StreakBadge({ streak }: Props) {
  const translateY = useSharedValue(20);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (streak.current > 0) {
      translateY.value = withSpring(0, { damping: 14, stiffness: 180 });
      opacity.value = withSpring(1);
    }
  }, [streak.current, translateY, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (streak.current === 0) return null;

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <LinearGradient
        colors={[Colors.streakBg, Colors.streakBgEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.badge, Shadows.topicGlow(Colors.streakAccent)]}
      >
        <Ionicons name="flame" size={20} color={Colors.streakAccent} />
        <Text style={styles.text}>
          {streak.current} dia{streak.current !== 1 ? 's' : ''} seguido{streak.current !== 1 ? 's' : ''}
        </Text>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: Radius.sm,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.25)',
  },
  text: {
    ...Typography.label,
    color: Colors.streakText,
  },
});
