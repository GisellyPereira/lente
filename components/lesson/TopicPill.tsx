import { Pressable, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import type { Topic } from '../../types';
import { TOPIC_COLORS } from '../../types';
import { Shadows, Typography, Radius } from '../../constants/design';
import { TopicColorsDark } from '../../constants/design';

interface Props {
  topic: Topic;
  active: boolean;
  onPress: (topic: Topic) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TopicPill({ topic, active, onPress }: Props) {
  const color = TOPIC_COLORS[topic];
  const colorDark = TopicColorsDark[topic] ?? color;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.93, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(topic);
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={animatedStyle}
    >
      {active ? (
        <LinearGradient
          colors={[color, colorDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.pill, Shadows.topicGlow(color)]}
        >
          <Text style={[styles.text, { color: '#FFFFFF' }]}>{topic}</Text>
        </LinearGradient>
      ) : (
        <Animated.View
          style={[styles.pill, { borderColor: color, borderWidth: 1.5, backgroundColor: 'transparent' }]}
        >
          <Text style={[styles.text, { color }]}>{topic}</Text>
        </Animated.View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radius.pill,
    marginRight: 10,
  },
  text: {
    ...Typography.label,
    textTransform: 'capitalize',
  },
});
