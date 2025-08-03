'use server';

/**
 * @fileOverview Generates embeddings for a given text.
 *
 * - generateEmbeddings - A function that handles the generation of embeddings.
 * - GenerateEmbeddingsInput - The input type for the generateEmbeddings function.
 * - GenerateEmbeddingsOutput - The return type for the generateEmbeddings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const GenerateEmbeddingsInputSchema = z.object({
  text: z.string().describe('The text to generate embeddings for.'),
});
export type GenerateEmbeddingsInput = z.infer<typeof GenerateEmbeddingsInputSchema>;

const GenerateEmbeddingsOutputSchema = z.object({
  embedding: z.array(z.number()).describe('The generated embedding.'),
});
export type GenerateEmbeddingsOutput = z.infer<typeof GenerateEmbeddingsOutputSchema>;

export async function generateEmbeddings(
  input: GenerateEmbeddingsInput
): Promise<GenerateEmbeddingsOutput> {
  const embeddings = await ai.embed({
    embedder: googleAI.embedder('text-embedding-004'),
    content: input.text,
  });

  return {embedding: embeddings};
}
