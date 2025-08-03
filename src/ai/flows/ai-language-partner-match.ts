'use server';

/**
 * @fileOverview An AI agent that suggests language partners based on user interests and experience.
 *
 * - suggestLanguagePartners - A function that suggests language partners to the user.
 * - LanguagePartnerMatchInput - The input type for the suggestLanguagePartners function.
 * - LanguagePartnerMatchOutput - The return type for the suggestLanguagePartners function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {generateEmbeddings} from './ai-generate-embeddings';

const LanguagePartnerMatchInputSchema = z.object({
  userLanguage: z.string().describe('The language the user is learning.'),
  userProficiency: z
    .string()
    .describe(
      'The user proficiency level in the language they are learning (e.g., beginner, intermediate, advanced).'
    ),
  userInterests: z
    .string()
    .describe('A comma separated list of the user interests.'),
  userExperience: z.string().describe('A description of the user experience.'),
});
export type LanguagePartnerMatchInput = z.infer<
  typeof LanguagePartnerMatchInputSchema
>;

const LanguagePartnerMatchOutputSchema = z.object({
  suggestedPartners: z
    .array(
      z.object({
        partnerId: z
          .string()
          .describe('The unique ID of the suggested language partner.'),
        partnerLanguage: z
          .string()
          .describe('The language the partner is fluent in.'),
        partnerProficiency: z
          .string()
          .describe(
            'The partner proficiency level in their language (e.g., native, advanced).'
          ),
        partnerInterests: z
          .string()
          .describe('A comma separated list of the partner interests.'),
        partnerExperience: z
          .string()
          .describe('A description of the partner experience.'),
        matchScore: z
          .number()
          .describe(
            'A numerical score representing the quality of the match (higher is better).'
          ),
        reason: z
          .string()
          .describe(
            'Why this partner is a good match for the user based on language, experience and interests'
          ),
      })
    )
    .describe(
      'A list of suggested language partners, ordered by match score (highest first).'
    ),
});
export type LanguagePartnerMatchOutput = z.infer<
  typeof LanguagePartnerMatchOutputSchema
>;

export async function suggestLanguagePartners(
  input: LanguagePartnerMatchInput
): Promise<LanguagePartnerMatchOutput> {
  return languagePartnerMatchFlow(input);
}

const languagePartnerMatchFlow = ai.defineFlow(
  {
    name: 'languagePartnerMatchFlow',
    inputSchema: LanguagePartnerMatchInputSchema,
    outputSchema: LanguagePartnerMatchOutputSchema,
    cache: {
      ttl: 3600, // Cache for 1 hour
    },
  },
  async input => {
    // Combine user's info into a single string for embedding
    const userProfileText = `Interests: ${input.userInterests}. Experience: ${input.userExperience}`;

    // Generate embedding for the user's profile
    const {embedding} = await generateEmbeddings({text: userProfileText});

    // Define a new prompt that includes the embedding
    const promptWithEmbedding = ai.definePrompt({
      name: 'languagePartnerMatchWithEmbeddingPrompt',
      input: {
        schema: z.object({
          userLanguage: z.string(),
          userProficiency: z.string(),
          userInterests: z.string(),
          userExperience: z.string(),
          userEmbedding: z.array(z.number()),
        }),
      },
      output: {schema: LanguagePartnerMatchOutputSchema},
      prompt: `You are an expert in language learning and finding compatible language partners.

      Given the following information about a user, including a semantic embedding of their interests and experience, suggest potential language partners. Use the embedding to find partners with similar interests and experiences, even if the keywords don't match exactly.

      User Language: {{{userLanguage}}}
      User Proficiency: {{{userProficiency}}}
      User Interests: {{{userInterests}}}
      User Experience: {{{userExperience}}}
      User Profile Embedding: (This is a vector representation, you should use it to find semantically similar partners)

      Suggest language partners that would be a good match for the user, considering their language, proficiency, interests, experience, and the provided embedding.
      Provide a match score (higher is better) and explain the reason for the match. Return a JSON array of suggested partners.
      `,
    });

    const {output} = await promptWithEmbedding({
      ...input,
      userEmbedding: embedding,
    });
    return output!;
  }
);
