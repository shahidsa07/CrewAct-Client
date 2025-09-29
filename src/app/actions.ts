
'use server';

import { suggestSupport } from '@/ai/flows/ai-suggested-support';
import type { SuggestSupportOutput } from '@/ai/flows/ai-suggested-support';
import { signup, login, logout, getSession } from '@/lib/session';
import { z } from 'zod';
import { redirect } from 'next/navigation';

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

const signupSchema = z.object({
  displayName: z.string().min(2, 'Display name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  skills: z.array(z.string()).optional(),
});

export async function handleSignup(prevState: any, formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const data = {
    ...rawData,
    skills: formData.getAll('skills[]')
  };
  
  const validatedFields = signupSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const response = await signup(validatedFields.data);

  if (response.error) {
    return { error: response.error };
  }
  
  redirect('/');
}


const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export async function handleLogin(prevState: any, formData: FormData) {
    const validatedFields = loginSchema.safeParse(
        Object.fromEntries(formData.entries())
    );

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const response = await login(validatedFields.data);

    if (response.error) {
        return { error: response.error };
    }

    redirect('/');
}

export async function handleLogout() {
    await logout();
    redirect('/');
}
