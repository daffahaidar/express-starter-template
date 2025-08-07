import { prismaClient } from "@/app";

export async function getUserByEmail(email: string) {
  const user = await prismaClient.user.findFirst({
    where: { email },
  });

  return user;
}
