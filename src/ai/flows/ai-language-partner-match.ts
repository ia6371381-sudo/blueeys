'use server';

/**
 * @fileOverview An AI agent that suggests language partners based on user interests and experience.
 *
 * - suggestLanguagePartners - A function that suggests language partners to the user.
 * - LanguagePartnerMatchInput - The input type for the suggestLanguagePartners function.
 * - LanguagePartnerMatchOutput - The return type for the suggestLanguagePartners function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const LanguagePartnerMatchInputSchema = z.object({
  userLanguage: z.string().describe('The language the user is learning.'),
  userProficiency: z.string().describe('The user proficiency level in the language they are learning (e.g., beginner, intermediate, advanced).'),
  userInterests: z.string().describe('A comma separated list of the user interests.'),
  userExperience: z.string().describe('A description of the user experience.'),
});
export type LanguagePartnerMatchInput = z.infer<typeof LanguagePartnerMatchInputSchema>;

const LanguagePartnerMatchOutputSchema = z.object({
  suggestedPartners: z.array(
    z.object({
      partnerId: z.string().describe('The unique ID of the suggested language partner.'),
      partnerLanguage: z.string().describe('The language the partner is fluent in.'),
      partnerProficiency: z.string().describe('The partner proficiency level in their language (e.g., native, advanced).'),
      partnerInterests: z.string().describe('A comma separated list of the partner interests.'),
      partnerExperience: z.string().describe('A description of the partner experience.'),
      matchScore: z.number().describe('A numerical score representing the quality of the match (higher is better).'),
      reason: z.string().describe('Why this partner is a good match for the user based on language, experience and interests'),
    })
  ).describe('A list of suggested language partners, ordered by match score (highest first).'),
});
export type LanguagePartnerMatchOutput = z.infer<typeof LanguagePartnerMatchOutputSchema>;

export async function suggestLanguagePartners(input: LanguagePartnerMatchInput): Promise<LanguagePartnerMatchOutput> {
  return languagePartnerMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'languagePartnerMatchPrompt',
  input: {schema: LanguagePartnerMatchInputSchema},
  output: {schema: LanguagePartnerMatchOutputSchema},
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an expert in language learning and finding compatible language partners.

  Given the following information about a user, suggest potential language partners:

  User Language: {{{userLanguage}}}
  User Proficiency: {{{userProficiency}}}
  User Interests: {{{userInterests}}}
  User Experience: {{{userExperience}}}

  Suggest language partners that would be a good match for the user, considering their language, proficiency, interests, and experience.
  Provide a match score (higher is better) and explain the reason for the match. Return a JSON array of suggested partners.
  `,
});

const languagePartnerMatchFlow = ai.defineFlow(
  {
    name: 'languagePartnerMatchFlow',
    inputSchema: LanguagePartnerMatchInputSchema,
    outputSchema: LanguagePartnerMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
