import { prismaClient } from "@/app";
import { UUID } from "@/validators/uuid";

export async function getProductById(id: UUID) {
  const product = await prismaClient.product.findUnique({
    where: { product_id: id },
  });

  return product;
}
