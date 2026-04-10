# CLAUDE.md

Este arquivo orienta o Claude Code (claude.ai/code) ao trabalhar neste repositório.

## Projeto

Lente é um app React Native (Expo SDK 54) de aprendizado contextual. O usuário aponta a câmera para objetos, o ML Kit identifica, e a Claude API gera micro-lições em português.

## Comandos

```bash
npm start                 # Servidor dev Expo
npm run android           # Rodar no Android
npm run ios               # Rodar no iOS
npm run prebuild          # Gerar projetos nativos (necessário para módulos nativos)
```

Não há test runner ou linter configurado. O app exige build nativo (`expo prebuild`) — não funciona no Expo Go por causa do vision-camera e ML Kit.

## Variáveis de ambiente

Requer `EXPO_PUBLIC_ANTHROPIC_API_KEY` no `.env` (ver `.env.example`).

## Arquitetura

**Roteamento**: Expo Router v6 (baseado em arquivos). Ponto de entrada: `app/_layout.tsx`.
- `app/(tabs)/index.tsx` — Tela da câmera (fullscreen + detecção de objetos)
- `app/(tabs)/trail.tsx` — Trilha de aprendizado (grid de objetos aprendidos + streak)
- `app/lesson/[id].tsx` — Tela de lição (conteúdo via streaming + pills de tópico)

**Fluxo de dados**: Tela → Zustand store → Service → API externa ou MMKV local.

- **Stores** (`stores/`): Zustand. `cameraStore` (estado do objeto detectado), `lessonStore` (conteúdo streaming + tópico ativo), `userStore` (objetos aprendidos + streak, persistidos via StorageService).
- **Services** (`services/`): `LessonService` faz streaming da Claude API via SSE com AsyncGenerator. `ObjectDetector` encapsula `@infinitered/react-native-mlkit-object-detection` com throttle de 30 frames. `StorageService` encapsula react-native-mmkv.
- **Components** (`components/`): Organizados por feature — `camera/`, `lesson/`, `trail/`.
- **Types** (`types/index.ts`): Interfaces compartilhadas e o union type `Topic` com arrays `TOPICS` e `TOPIC_COLORS`.

**Estilização**: NativeWind v4 (TailwindCSS) configurado via `metro.config.js`, `babel.config.js` e `tailwind.config.js`. Telas usam StyleSheet; NativeWind disponível para componentes.

## Convenções

- Todo texto voltado ao usuário é em português brasileiro
- Modelo da Claude API: `claude-haiku-4-5-20251001`, máximo 80 palavras por lição
- Tópicos são um union fechado: `'química' | 'história' | 'origem' | 'economia'`
- Detecção de objetos roda via snapshots (takePhoto) a cada 2s, não por frame processor
