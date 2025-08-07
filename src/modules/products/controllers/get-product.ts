import { Request, Response } from "express";
import { getAllProducts } from "../services/get-product";

export async function getAllProductController(req: Request, res: Response) {
  const products = await getAllProducts();
  res.status(200).json({
    code: 200,
    status: "Success",
    message: "Berhasil mendapatkan semua produk!",
    data: products,
  });
}
