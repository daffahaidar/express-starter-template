import { prismaClient } from "@/app";
import { UUID } from "@/validators/uuid";

export async function getUserById(id: UUID) {
  const user = await prismaClient.user.findUnique({
    where: { user_id: id },
  });

  return user;
}
