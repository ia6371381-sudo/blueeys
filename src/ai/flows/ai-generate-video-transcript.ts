'use server';

/**
 * @fileOverview Generates a transcript of a video conversation, identifying topics and new words.
 *
 * - generateVideoTranscript - A function that handles the generation of the video transcript.
 * - GenerateVideoTranscriptInput - The input type for the generateVideoTranscript function.
 * - GenerateVideoTranscriptOutput - The return type for the generateVideoTranscript function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateVideoTranscriptInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video of a conversation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateVideoTranscriptInput = z.infer<typeof GenerateVideoTranscriptInputSchema>;

const GenerateVideoTranscriptOutputSchema = z.object({
  transcript: z.string().describe('The transcript of the video, with identified topics and new words.'),
});
export type GenerateVideoTranscriptOutput = z.infer<typeof GenerateVideoTranscriptOutputSchema>;

export async function generateVideoTranscript(input: GenerateVideoTranscriptInput): Promise<GenerateVideoTranscriptOutput> {
  return generateVideoTranscriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVideoTranscriptPrompt',
  input: {schema: GenerateVideoTranscriptInputSchema},
  output: {schema: GenerateVideoTranscriptOutputSchema},
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an AI that transcribes video conversations and identifies key topics and new words encountered during the conversation.

  Analyze the following video and provide a transcript that includes:
  - The full conversation transcript.
  - Identification of the main topics discussed.
  - A list of new or unfamiliar words used, with their definitions or explanations in the context of the conversation.

  Video: {{media url=videoDataUri}}
  `,
});

const generateVideoTranscriptFlow = ai.defineFlow(
  {
    name: 'generateVideoTranscriptFlow',
    inputSchema: GenerateVideoTranscriptInputSchema,
    outputSchema: GenerateVideoTranscriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
