import { Router } from "express";
import { errorHandler } from "@/handlers";
import { registerController } from "../controllers/register";
import { loginController } from "../controllers/login";
import { refreshTokenController } from "../controllers/refresh-token";

const authRoutes: Router = Router();
authRoutes.post("/register", errorHandler(registerController));
authRoutes.post("/login", errorHandler(loginController));
authRoutes.post("/refresh-token", errorHandler(refreshTokenController));

export default authRoutes;
