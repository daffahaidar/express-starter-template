import { z } from "zod";

export const uuidSchema = z.string().uuid("ID tidak valid");

export type UUID = z.infer<typeof uuidSchema>;
