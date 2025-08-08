import { Router } from "express";
import { errorHandler } from "@/handlers";
import { getAllProductController } from "../controllers/get-product";
import { getProductByIdController } from "../controllers/get-product-by-id";
import { createProductController } from "../controllers/create-product";
import { updateProductController } from "../controllers/update-product";
import { deleteProductController } from "../controllers/delete-product";
import { authMiddleware } from "@/middlewares/auth";
import { Role } from "@prisma/client";

const productRoutes: Router = Router();

productRoutes.post("/create", errorHandler(createProductController));
productRoutes.patch("/update/:id", errorHandler(updateProductController));
productRoutes.delete("/delete/:id", errorHandler(deleteProductController));
productRoutes.get(
  "/",
  authMiddleware([Role.User, Role.Admin]),
  errorHandler(getAllProductController)
);
productRoutes.get("/:id", errorHandler(getProductByIdController));

export default productRoutes;
