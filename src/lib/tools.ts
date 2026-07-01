export interface AITool {
  id: string;
  name: string;
  maker: string;
  spec: string;
  mediaType: 'placeholder' | 'waveform';
  previewColor: string;
  accentRgb: string;
  category: string;
}

export const TOOLS: AITool[] = [
  {
    id: 'seedance',
    name: 'Seedance 2.0',
    maker: 'ByteDance',
    spec: 'Text-to-video with multi-resolution output, multiple aspect ratios, and optional audio generation.',
    mediaType: 'placeholder',
    previewColor: '#D6E8F5',
    accentRgb: '74 143 212',
    category: 'VIDEO',
  },
  {
    id: 'kling',
    name: 'Kling V3',
    maker: 'Kling AI',
    spec: 'Flagship video generation model with support for multiple aspect ratios and durations.',
    mediaType: 'placeholder',
    previewColor: '#F5D6D6',
    accentRgb: '196 64 64',
    category: 'VIDEO',
  },
  {
    id: 'grok',
    name: 'Grok Imagine',
    maker: 'xAI',
    spec: "xAI's image generation model for fast, high-fidelity visual output.",
    mediaType: 'placeholder',
    previewColor: '#E8D6F5',
    accentRgb: '130 74 196',
    category: 'IMAGE',
  },
  {
    id: 'heygen',
    name: 'HeyGen Avatar 4',
    maker: 'HeyGen',
    spec: 'AI-generated talking avatar videos from a single uploaded image.',
    mediaType: 'placeholder',
    previewColor: '#D6F5E4',
    accentRgb: '48 168 100',
    category: 'AVATAR',
  },
  {
    id: 'nanobanana',
    name: 'Nano Banana Pro',
    maker: 'Nano Banana',
    spec: 'High-quality image generation using Gemini 3 Pro. Photorealistic output at scale.',
    mediaType: 'placeholder',
    previewColor: '#F5EDD6',
    accentRgb: '180 128 48',
    category: 'IMAGE',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs TTS',
    maker: 'ElevenLabs',
    spec: 'Text-to-speech for generating broadcast-quality voiceovers in any language.',
    mediaType: 'waveform',
    previewColor: '#FFF9E0',
    accentRgb: '200 155 20',
    category: 'AUDIO',
  },
];
