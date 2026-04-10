import { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { useCameraStore } from '../../stores/cameraStore';
import { DetectionOverlay } from '../../components/camera/DetectionOverlay';
import { ShutterButton } from '../../components/camera/ShutterButton';
import { Colors, Shadows, Typography, Radius } from '../../constants/design';

const MOCK_OBJECTS = [
  'Caneca', 'Cadeira', 'Teclado', 'Livro', 'Planta',
  'Lâmpada', 'Garrafa', 'Relógio', 'Óculos', 'Celular',
];

export default function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const detectedObject = useCameraStore((s) => s.detectedObject);
  const setDetectedObject = useCameraStore((s) => s.setDetectedObject);

  const [mockIndex, setMockIndex] = useState(0);

  const handleCameraReady = useCallback(() => {
    const interval = setInterval(() => {
      setMockIndex((prev) => {
        const next = (prev + 1) % MOCK_OBJECTS.length;
        setDetectedObject({
          label: MOCK_OBJECTS[next],
          confidence: 0.75 + Math.random() * 0.2,
          bounds: { top: 220, left: 60, width: 240, height: 200 },
        });
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [setDetectedObject]);

  const handleShutter = useCallback(() => {
    if (!detectedObject) return;
    router.push({
      pathname: '/lesson/[id]',
      params: { id: detectedObject.label },
    });
  }, [detectedObject, router]);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <LinearGradient
        colors={[Colors.bgDeep, '#0F1A14']}
        style={styles.permissionContainer}
      >
        <View style={styles.permissionIconWrap}>
          <Ionicons name="camera-outline" size={64} color={Colors.accent} />
        </View>
        <Text style={styles.permissionTitle}>Acesso à câmera</Text>
        <Text style={styles.permissionText}>
          Precisamos da câmera para identificar{'\n'}objetos ao seu redor
        </Text>
        <LinearGradient
          colors={[Colors.accent, Colors.accentDark]}
          style={[styles.permissionButton, Shadows.glow]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.permissionButtonText} onPress={requestPermission}>
            Permitir câmera
          </Text>
        </LinearGradient>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="back"
        onCameraReady={handleCameraReady}
      />

      {detectedObject && (
        <DetectionOverlay bounds={detectedObject.bounds} visible />
      )}

      {/* Bottom glass panel */}
      <View style={styles.bottomPanel}>
        <BlurView intensity={60} tint="dark" style={styles.blurFill}>
          <View style={styles.blurOverlay} />
        </BlurView>

        <View style={styles.bottomContent}>
          {detectedObject && (
            <Animated.View
              entering={FadeIn.springify().damping(15)}
              style={styles.badge}
            >
              <View style={styles.badgeIndicator} />
              <View style={styles.badgeTextWrap}>
                <Text style={styles.badgeLabel}>{detectedObject.label}</Text>
                <View style={styles.confidencePill}>
                  <Text style={styles.confidenceText}>
                    {Math.round(detectedObject.confidence * 100)}%
                  </Text>
                </View>
              </View>
            </Animated.View>
          )}

          <ShutterButton
            onPress={handleShutter}
            disabled={!detectedObject}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDeep,
  },
  // Permission screen
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  permissionIconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.accentDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  permissionTitle: {
    ...Typography.titleLG,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  permissionText: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  permissionButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: Radius.pill,
  },
  permissionButtonText: {
    ...Typography.label,
    color: Colors.white,
    textAlign: 'center',
  },
  // Bottom panel
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
  },
  blurFill: {
    ...StyleSheet.absoluteFillObject,
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,10,12,0.5)',
    borderTopWidth: 0.5,
    borderTopColor: Colors.bgGlassBorder,
  },
  bottomContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    paddingBottom: 20,
  },
  // Detection badge
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.sm,
    borderWidth: 0.5,
    borderColor: Colors.bgGlassBorder,
    overflow: 'hidden',
  },
  badgeIndicator: {
    width: 3,
    height: '100%',
    backgroundColor: Colors.accent,
  },
  badgeTextWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
  },
  badgeLabel: {
    ...Typography.titleMD,
    color: Colors.textPrimary,
  },
  confidencePill: {
    backgroundColor: Colors.accentDim,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  confidenceText: {
    ...Typography.caption,
    color: Colors.accent,
  },
});
