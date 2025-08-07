import { NextFunction, Request, Response } from "express";
import { HttpExeption } from "../exceptions/root.exception";

export const errorMiddleware = (
  error: HttpExeption,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(error.code).json({
    code: error.code,
    status: error.status,
    message: error.message,
  });
};
