import { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLessonStore } from '../../stores/lessonStore';
import { useUserStore } from '../../stores/userStore';
import { generate } from '../../services/LessonService';
import { LessonCard } from '../../components/lesson/LessonCard';
import { TopicPill } from '../../components/lesson/TopicPill';
import {
  TOPICS,
  TOPIC_COLORS,
  type Topic,
} from '../../types';
import {
  Colors,
  TopicColorsDark,
  Typography,
  Radius,
  Shadows,
} from '../../constants/design';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const currentLesson = useLessonStore((s) => s.currentLesson);
  const isLoading = useLessonStore((s) => s.isLoading);
  const activeTopic = useLessonStore((s) => s.activeTopic);
  const appendToken = useLessonStore((s) => s.appendToken);
  const setLesson = useLessonStore((s) => s.setLesson);
  const setIsLoading = useLessonStore((s) => s.setIsLoading);
  const setTopic = useLessonStore((s) => s.setTopic);
  const reset = useLessonStore((s) => s.reset);

  const addObject = useUserStore((s) => s.addObject);
  const updateStreak = useUserStore((s) => s.updateStreak);

  const objectName = id ?? 'Objeto';
  const topicColor = TOPIC_COLORS[activeTopic];
  const topicColorDark = TopicColorsDark[activeTopic] ?? topicColor;

  const progressAnim = useRef(new Animated.Value(0.25)).current;

  const fetchLesson = useCallback(
    async (topic: Topic) => {
      setLesson('');
      setIsLoading(true);
      try {
        const stream = generate(objectName, topic);
        for await (const token of stream) {
          appendToken(token);
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro desconhecido';
        setLesson(`Não foi possível gerar a lição: ${message}`);
      } finally {
        setIsLoading(false);
      }
    },
    [objectName, setLesson, setIsLoading, appendToken],
  );

  useEffect(() => {
    fetchLesson(activeTopic);
  }, []);

  const handleTopicChange = (topic: Topic) => {
    if (topic === activeTopic && !isLoading) return;
    setTopic(topic);

    const topicIndex = TOPICS.indexOf(topic) + 1;
    Animated.timing(progressAnim, {
      toValue: topicIndex / TOPICS.length,
      duration: 300,
      useNativeDriver: false,
    }).start();

    fetchLesson(topic);
  };

  const handleClose = () => {
    addObject(objectName, activeTopic);
    updateStreak();
    reset();
    router.back();
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header with gradient */}
      <LinearGradient
        colors={[topicColor, topicColorDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* Decorative large letter */}
        <Text style={styles.decorLetter}>
          {objectName.charAt(0).toUpperCase()}
        </Text>

        {/* Close button */}
        <Pressable onPress={handleClose} style={styles.closeButton}>
          <View style={styles.closeCircle}>
            <Ionicons name="close" size={18} color={Colors.white} />
          </View>
        </Pressable>

        <Text style={styles.objectName}>{objectName}</Text>
        <View style={styles.topicPill}>
          <Text style={styles.topicPillText}>{activeTopic}</Text>
        </View>
      </LinearGradient>

      {/* Animated progress bar */}
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFillWrap, { width: progressWidth }]}>
          <LinearGradient
            colors={[Colors.accent, Colors.accentDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.progressFill}
          />
        </Animated.View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentInner}
        showsVerticalScrollIndicator={false}
      >
        {/* Topic pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsRow}
        >
          {TOPICS.map((topic) => (
            <TopicPill
              key={topic}
              topic={topic}
              active={topic === activeTopic}
              onPress={handleTopicChange}
            />
          ))}
        </ScrollView>

        <LessonCard content={currentLesson} isLoading={isLoading} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgLightSubtle,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingTop: 16,
    overflow: 'hidden',
  },
  decorLetter: {
    position: 'absolute',
    top: -20,
    right: -10,
    fontSize: 140,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.08)',
  },
  closeButton: {
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  closeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  objectName: {
    ...Typography.titleXL,
    color: Colors.white,
  },
  topicPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    marginTop: 8,
  },
  topicPillText: {
    ...Typography.caption,
    color: Colors.white,
    textTransform: 'capitalize',
  },
  progressTrack: {
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  progressFillWrap: {
    height: 4,
  },
  progressFill: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentInner: {
    padding: 20,
    gap: 22,
    paddingBottom: 40,
  },
  pillsRow: {
    paddingVertical: 4,
  },
});
