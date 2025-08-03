import { config } from 'dotenv';
config();

import '@/ai/flows/ai-language-partner-match.ts';
import '@/ai/flows/ai-generate-practice-prompts.ts';
import '@/ai/flows/ai-generate-video-transcript.ts';
import '@/ai/flows/ai-generate-embeddings.ts';
import '@/ai/flows/ai-text-to-speech.ts';
import '@/ai/flows/ai-generate-video.ts';
