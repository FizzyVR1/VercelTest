import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  accountType: z.enum(['PERMANENT', 'TEMPORARY']),
  expiresAt: z.string().datetime().optional(),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const EmployeeSchema = z.object({
  name: z.string().min(1),
  id: z.coerce.number().int().positive(),
});

export const RosterUpdateSchema = z.object({
  rows: z.array(z.object({
    rowIndex: z.number().int().min(2),
    name: z.string().min(1),
    id: z.number().int().positive(),
  }))
});
