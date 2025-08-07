import { prismaClient } from "@/app";
import { UUID } from "@/validators/uuid";

export async function deleteProduct(id: UUID) {
  await prismaClient.product.delete({ where: { product_id: id } });
}
