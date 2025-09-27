'use server';
/**
 * @fileOverview Provides AI-suggested support articles and tutorials for students facing challenges in their projects.
 *
 * - suggestSupport - A function that suggests relevant support resources based on the student's query.
 * - SuggestSupportInput - The input type for the suggestSupport function.
 * - SuggestSupportOutput - The return type for the suggestSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSupportInputSchema = z.object({
  query: z.string().describe('The student\u2019s question or problem description.'),
});
export type SuggestSupportInput = z.infer<typeof SuggestSupportInputSchema>;

const SuggestSupportOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the support article or tutorial.'),
      url: z.string().url().describe('The URL of the support resource.'),
      description: z.string().describe('A brief description of the support resource.'),
    })
  ).describe('A list of suggested support articles and tutorials.'),
});
export type SuggestSupportOutput = z.infer<typeof SuggestSupportOutputSchema>;

export async function suggestSupport(input: SuggestSupportInput): Promise<SuggestSupportOutput> {
  return suggestSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSupportPrompt',
  input: {schema: SuggestSupportInputSchema},
  output: {schema: SuggestSupportOutputSchema},
  prompt: `You are an AI assistant designed to provide students with relevant support articles and tutorials based on their questions or problems.

  Based on the following query:
  {{query}}

  Suggest a list of support resources that can help the student. Each resource should have a title, URL, and a brief description.
  Return the response in JSON format.
  `,
});

const suggestSupportFlow = ai.defineFlow(
  {
    name: 'suggestSupportFlow',
    inputSchema: SuggestSupportInputSchema,
    outputSchema: SuggestSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
