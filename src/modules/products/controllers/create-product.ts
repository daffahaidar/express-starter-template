import { Request, Response } from "express";
import { createProduct } from "../services/create-product";
import { createProductSchema } from "../validators/product";
import { BadRequestsException } from "@/exceptions/bad-request.exception";

export async function createProductController(req: Request, res: Response) {
  const parseResult = createProductSchema.safeParse(req.body);

  if (!parseResult.success) {
    const errors = parseResult.error.errors
      .map((err) => err.message)
      .join(", ");
    throw new BadRequestsException("Bad Request", errors);
  }

  const product = await createProduct(parseResult.data);

  res.status(201).json({
    code: 201,
    status: "Success",
    message: "Berhasil menambahkan produk!",
    data: product,
  });
}
