import type { Topic } from '../types';

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-haiku-4-5-20251001';

// In production, use a backend proxy. For MVP, key is stored in env.
function getApiKey(): string {
  const key = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!key) throw new Error('EXPO_PUBLIC_ANTHROPIC_API_KEY não configurada');
  return key;
}

export async function* generate(
  object: string,
  topic: Topic,
): AsyncGenerator<string> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': getApiKey(),
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 256,
      stream: true,
      system:
        'Você é um professor que explica o mundo cotidiano de forma curiosa e acessível. Responda sempre em português, máximo 80 palavras, tom conversacional.',
      messages: [
        {
          role: 'user',
          content: `Explique algo fascinante sobre '${object}' pelo ângulo de ${topic}.`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API error ${response.status}: ${error}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('Stream não disponível');

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6).trim();
      if (data === '[DONE]') return;

      try {
        const parsed = JSON.parse(data);
        if (
          parsed.type === 'content_block_delta' &&
          parsed.delta?.type === 'text_delta'
        ) {
          yield parsed.delta.text;
        }
      } catch {
        // Skip malformed JSON chunks
      }
    }
  }
}
