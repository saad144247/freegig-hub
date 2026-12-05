import { z } from 'zod';

export const proposalSchema = z.object({
  proposedRate: z.coerce
    .number({ invalid_type_error: 'Enter a valid numeric rate or budget.' })
    .positive('Proposed rate or budget must be greater than 0.')
    .max(250000, 'Proposed amount cannot exceed 250,000.'),
  estimatedDays: z.coerce
    .number({ invalid_type_error: 'Enter estimated delivery in days.' })
    .int('Delivery days must be a whole number.')
    .min(1, 'Minimum turnaround is 1 day.')
    .max(365, 'Maximum turnaround is 365 days.'),
  coverLetter: z
    .string()
    .trim()
    .min(25, 'Cover letter must be at least 25 characters.')
    .max(2000, 'Cover letter cannot exceed 2000 characters.'),
  portfolioUrl: z
    .string()
    .trim()
    .url('Enter a valid URL starting with https:// or http://')
    .or(z.literal('')),
});

export type ProposalFormValues = z.infer<typeof proposalSchema>;