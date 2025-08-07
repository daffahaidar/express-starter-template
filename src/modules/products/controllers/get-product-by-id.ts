import { Request, Response } from "express";
import { getProductById } from "../services/get-product-by-id";
import { uuidSchema } from "@/validators/uuid";
import { BadRequestsException } from "@/exceptions/bad-request.exception";

export async function getProductByIdController(req: Request, res: Response) {
  const { id } = req.params;

  const checkId = uuidSchema.safeParse(id);

  if (!checkId.success) {
    throw new BadRequestsException("Bad Request", "ID tidak valid");
  }

  const product = await getProductById(id);

  if (!product) {
    throw new BadRequestsException("Not Found", "Produk tidak ditemukan!");
  }

  res.status(200).json({
    code: 200,
    status: "Success",
    message: "Berhasil mendapatkan produk!",
    data: product,
  });
}
