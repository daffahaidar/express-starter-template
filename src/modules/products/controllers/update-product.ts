import { Request, Response } from "express";
import { updateProduct } from "../services/update-product";
import { uuidSchema } from "@/validators/uuid";
import { createProductSchema } from "../validators/product";
import { BadRequestsException } from "@/exceptions/bad-request.exception";
import { NotFoundException } from "@/exceptions/not-found.exception";
import { getProductById } from "../services/get-product-by-id";

export async function updateProductController(req: Request, res: Response) {
  const { id } = req.params;

  const checkId = uuidSchema.safeParse(id);
  if (!checkId.success) {
    throw new BadRequestsException("Bad Request", "ID tidak valid");
  }

  const productExists = await getProductById(id);

  if (!productExists) {
    throw new NotFoundException("Not Found", "Produk tidak ditemukan!");
  }

  const parseResult = createProductSchema.safeParse(req.body);

  if (!parseResult.success) {
    const errors = parseResult.error.errors
      .map((err) => err.message)
      .join(", ");
    throw new BadRequestsException("Bad Request", errors);
  }

  const product = await updateProduct(id, req.body);

  res.status(200).json({
    code: 200,
    status: "Success",
    message: "Berhasil memperbarui produk!",
    data: product,
  });
}
