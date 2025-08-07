import { prismaClient } from "@/app";
import { registerDTO } from "../validators/register";

export async function register(data: registerDTO) {
  const { name, email, password, role } = data;

  return prismaClient.user.create({
    data: {
      name,
      email,
      password,
      role,
    },
  });
}
