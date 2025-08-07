import { prismaClient } from "@/app";
import { CreateProductDTO } from "../validators/product";

export async function createProduct(data: CreateProductDTO) {
  const { name, price, description, stock_quantity } = data;

  return prismaClient.product.create({
    data: {
      name,
      price,
      description,
      stock_quantity,
    },
  });
}
