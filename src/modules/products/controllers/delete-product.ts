import { Request, Response } from "express";
import { deleteProduct } from "../services/delete-product";
import { NotFoundException } from "@/exceptions/not-found.exception";
import { uuidSchema } from "@/validators/uuid";
import { BadRequestsException } from "@/exceptions/bad-request.exception";
import { getProductById } from "../services/get-product-by-id";

export async function deleteProductController(req: Request, res: Response) {
  const { id } = req.params;

  const checkId = uuidSchema.safeParse(id);
  if (!checkId.success) {
    throw new BadRequestsException("Bad Request", "ID tidak valid");
  }

  const productExists = await getProductById(id);

  if (!productExists) {
    throw new NotFoundException("Not Found", "Produk tidak ditemukan!");
  }

  await deleteProduct(id);

  res.status(200).json({
    code: 200,
    status: "Success",
    message: "Berhasil menghapus produk!",
  });
}
