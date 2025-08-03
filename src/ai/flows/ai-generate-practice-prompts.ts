'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating practice prompts and exercises tailored to a user's skill level and interests.
 *
 * - generatePracticePrompts - A function that generates practice prompts and exercises.
 * - GeneratePracticePromptsInput - The input type for the generatePracticePrompts function.
 * - GeneratePracticePromptsOutput - The return type for the generatePracticePrompts function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const GeneratePracticePromptsInputSchema = z.object({
  skillLevel: z
    .string()
    .describe('The user\'s current skill level in the language.'),
  interests: z
    .string()
    .describe('The user\'s interests, which can be used to tailor the prompts and exercises.'),
  language: z.string().describe('The language the user is learning.'),
});
export type GeneratePracticePromptsInput = z.infer<
  typeof GeneratePracticePromptsInputSchema
>;

const GeneratePracticePromptsOutputSchema = z.object({
  prompts: z
    .array(z.string())
    .describe('A list of practice prompts tailored to the user.'),
  exercises: z
    .array(z.string())
    .describe('A list of exercises tailored to the user.'),
});
export type GeneratePracticePromptsOutput = z.infer<
  typeof GeneratePracticePromptsOutputSchema
>;

export async function generatePracticePrompts(
  input: GeneratePracticePromptsInput
): Promise<GeneratePracticePromptsOutput> {
  return generatePracticePromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePracticePromptsPrompt',
  input: {schema: GeneratePracticePromptsInputSchema},
  output: {schema: GeneratePracticePromptsOutputSchema},
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an AI language learning assistant. Your task is to generate a list of practice prompts and exercises based on the topic provided by the user.

Topic of interest: {{{interests}}}
User's skill level: {{{skillLevel}}}
Language to practice: {{{language}}}

Please generate specific and relevant prompts and exercises that are appropriate for the user's skill level and are directly related to the topic of "{{interests}}".

Output ONLY in JSON format.`,
});

const generatePracticePromptsFlow = ai.defineFlow(
  {
    name: 'generatePracticePromptsFlow',
    inputSchema: GeneratePracticePromptsInputSchema,
    outputSchema: GeneratePracticePromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
