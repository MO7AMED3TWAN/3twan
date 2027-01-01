import { config } from './config.js'
import type { Language } from '../src/conversation.js'

// Match the Charon recording in /atwan-eg.mp3. Speech direction stays outside spoken text.
export function speechPayload(text: string, language: Language) {
  const style =
    language === 'ar'
      ? 'Warm, confident young Egyptian male engineer speaking naturally to one person in conversational Egyptian Arabic, Cairo accent. Friendly, brisk and clear. No background sound.'
      : 'Warm, confident young Egyptian male engineer speaking natural conversational English to one person with a light Egyptian accent. Friendly, brisk and clear. No background sound.'
  return {
    input: [
      {
        type: 'user_input',
        content: [
          {
            type: 'text',
            text,
            annotations: [{ type: 'speech_metadata', style }],
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: { speech_config: [{ voice: config.speaker }] },
  }
}
