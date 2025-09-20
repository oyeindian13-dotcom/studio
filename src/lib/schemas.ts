import { z } from 'zod';

export const newApplicationSchema = z.object({
  applicantName: z.string().min(2, {
    message: 'Applicant name must be at least 2 characters.',
  }),
  contactInfo: z.string().min(5, {
    message: 'Please enter a valid email or phone number.',
  }),
  loanAmount: z.coerce.number().positive({
    message: 'Loan amount must be a positive number.',
  }),
  goldWeight: z.coerce.number().positive({
    message: 'Weight must be a positive number.',
  }),
  goldPurity: z.coerce.number().min(1).max(24, {
    message: 'Purity must be between 1 and 24 karats.',
  }),
});

export type NewApplication = z.infer<typeof newApplicationSchema>;
