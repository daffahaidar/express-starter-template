import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1, "Nama produk wajib diisi"),
  price: z.number().min(1, "Harga harus lebih dari 0"),
  description: z.string().min(1, "Deskripsi wajib diisi"),
  stock_quantity: z.number().min(1, "Stok harus lebih dari 0"),
});

export type CreateProductDTO = z.infer<typeof createProductSchema>;
