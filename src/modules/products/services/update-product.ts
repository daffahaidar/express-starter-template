import { prismaClient } from "@/app";
import { CreateProductDTO } from "../validators/product";
import { UUID } from "@/validators/uuid";

export async function updateProduct(id: UUID, data: CreateProductDTO) {
  const { name, price, description, stock_quantity } = data;

  return prismaClient.product.update({
    where: { product_id: id },
    data: {
      name,
      price,
      description,
      stock_quantity,
    },
  });
}
