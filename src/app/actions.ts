
'use server';

import { suggestSupport } from '@/ai/flows/ai-suggested-support';
import type { SuggestSupportOutput } from '@/ai/flows/ai-suggested-support';

export async function getAiSuggestions(
  query: string
): Promise<{ suggestions: SuggestSupportOutput['suggestions'] | null; error: string | null }> {
  if (!query) {
    return { suggestions: null, error: 'Query cannot be empty.' };
  }

  try {
    const result = await suggestSupport({ query });
    return { suggestions: result.suggestions, error: null };
  } catch (e) {
    console.error(e);
    return { suggestions: null, error: 'Failed to get suggestions from AI. Please try again.' };
  }
}
