import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const caseSearchSchema = z.object({
  query: z.string().min(1).max(120)
});

