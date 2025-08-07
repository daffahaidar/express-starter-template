import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string(),
});

export type loginDTO = z.infer<typeof loginSchema>;
