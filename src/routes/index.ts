import { Router } from "express";
import productRoutes from "@/modules/products/routes/route";
import authRoutes from "@/modules/auth/routes/route";

const rootRouter: Router = Router();

rootRouter.use("/auth", authRoutes);
rootRouter.use("/products", productRoutes);

export default rootRouter;
