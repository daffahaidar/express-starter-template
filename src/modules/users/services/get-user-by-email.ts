import { prismaClient } from "@/app";

export async function getUserByEmail(email: string) {
  const user = await prismaClient.user.findFirst({
    where: { email },
  });

  // using raw query for demonstration purposes
  // const user = await prismaClient.$queryRaw`
  //   SELECT * FROM "User" WHERE email = ${email}
  // `;

  return user;
}
