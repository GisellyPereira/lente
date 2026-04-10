import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import type { LearnedObject } from '../../types';
import { Colors, Shadows, Typography, Radius } from '../../constants/design';

interface Props {
  objects: LearnedObject[];
  onPress: (obj: LearnedObject) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function ObjectCell({ item, onPress }: { item: LearnedObject; onPress: () => void }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      style={[styles.cell, animatedStyle]}
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.93, { damping: 15, stiffness: 300 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 12, stiffness: 200 });
      }}
    >
      <LinearGradient
        colors={[item.color, item.color + '99']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.thumbnail, Shadows.sm]}
      >
        <Text style={styles.initial}>
          {item.label.charAt(0).toUpperCase()}
        </Text>
        {/* Topic count badge */}
        <View style={styles.topicBadge}>
          <Text style={styles.topicBadgeText}>{item.topics.length}</Text>
        </View>
      </LinearGradient>
      <Text style={styles.label} numberOfLines={1}>
        {item.label}
      </Text>
    </AnimatedPressable>
  );
}

export function ObjectGrid({ objects, onPress }: Props) {
  if (objects.length === 0) {
    return (
      <View style={styles.empty}>
        <View style={styles.emptyCircles}>
          <View style={[styles.emptyCircle, styles.emptyCircle1]} />
          <View style={[styles.emptyCircle, styles.emptyCircle2]} />
          <Ionicons name="camera-outline" size={56} color="#CBD5E1" />
        </View>
        <Text style={styles.emptyTitle}>Nenhum objeto ainda</Text>
        <Text style={styles.emptyText}>
          Use a câmera para identificar objetos{'\n'}e começar sua trilha de aprendizado
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={objects}
      numColumns={3}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.grid}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) => (
        <ObjectCell item={item} onPress={() => onPress(item)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  grid: {
    padding: 16,
  },
  row: {
    gap: 14,
    marginBottom: 16,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    maxWidth: '33.33%',
  },
  thumbnail: {
    width: 88,
    height: 88,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    ...Typography.titleLG,
    color: Colors.white,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  topicBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: Colors.accent,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.bgLightCard,
  },
  topicBadgeText: {
    ...Typography.small,
    color: Colors.white,
    fontWeight: '700',
  },
  label: {
    ...Typography.caption,
    color: Colors.textDark,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyCircles: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyCircle: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 100,
    borderStyle: 'dashed',
  },
  emptyCircle1: {
    width: 100,
    height: 100,
  },
  emptyCircle2: {
    width: 140,
    height: 140,
  },
  emptyTitle: {
    ...Typography.titleMD,
    color: Colors.textDark,
    marginBottom: 6,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.textDarkMuted,
    textAlign: 'center',
  },
});
