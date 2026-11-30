import { z } from 'zod';
export const textInputSchema = z.string().trim().min(15, 'Paste at least 15 characters so there is something to check.').max(20000, 'Text is too long. Keep it under 20,000 characters.');
export const urlInputSchema = z.url('Enter a full URL starting with https://.').refine((value) => value.startsWith('https://') || value.startsWith('http://'), 'Use an http or https URL.');
export const imageFileSchema = z.object({ type: z.enum(['image/png', 'image/jpeg']), size: z.number().int().positive().max(5 * 1024 * 1024) });
