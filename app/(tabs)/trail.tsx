import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '../../stores/userStore';
import { ObjectGrid } from '../../components/trail/ObjectGrid';
import { StreakBadge } from '../../components/trail/StreakBadge';
import { Colors, Shadows, Typography, Radius } from '../../constants/design';
import type { LearnedObject } from '../../types';

export default function TrailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const learnedObjects = useUserStore((s) => s.learnedObjects);
  const streak = useUserStore((s) => s.streak);

  const handleObjectPress = (obj: LearnedObject) => {
    router.push({
      pathname: '/lesson/[id]',
      params: { id: obj.label },
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={[styles.header, Shadows.sm]}>
        <Text style={styles.title}>Trilha de Aprendizado</Text>
        <LinearGradient
          colors={[Colors.accent, Colors.accentDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.accentLine}
        />
        <Text style={styles.subtitle}>
          {learnedObjects.length} objeto{learnedObjects.length !== 1 ? 's' : ''} explorado{learnedObjects.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <StreakBadge streak={streak} />
      <ObjectGrid objects={learnedObjects} onPress={handleObjectPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgLight,
  },
  header: {
    backgroundColor: Colors.bgLightCard,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    marginBottom: 8,
  },
  title: {
    ...Typography.titleXL,
    color: Colors.textDark,
  },
  accentLine: {
    height: 2.5,
    width: 40,
    borderRadius: 2,
    marginTop: 8,
    marginBottom: 8,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textDarkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
