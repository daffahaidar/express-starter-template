import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string({ required_error: "Nama harus diisi!" })
    .min(1, "Nama wajib diisi"),
  email: z
    .string({ required_error: "Email harus diisi!" })
    .email("Email tidak valid"),
  password: z
    .string({ required_error: "Masukkan password anda!" })
    .min(6, "Password minimal 6 karakter"),
  role: z.enum(["Admin", "User"], {
    message: "Role harus 'Admin' atau 'User'",
  }),
});

export type registerDTO = z.infer<typeof registerSchema>;
