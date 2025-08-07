import { prismaClient } from "@/app";

export async function getAllProducts() {
  return prismaClient.product.findMany({
    orderBy: { created_at: "desc" },
  });
}
