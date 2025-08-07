import { Request, Response, NextFunction } from "express";
import { HttpExeption } from "@/exceptions/root.exception";
import { InternalException } from "@/exceptions/internal.exception";
import { ZodError } from "zod";
import { BadRequestsException } from "@/exceptions/bad-request.exception";
import { UnprocessableEntity } from "@/exceptions/validation.exception";
import { UnauthorizedException } from "@/exceptions/unauthorized.exception";

export const errorHandler = (method: Function) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await method(req, res, next);
    } catch (error: any) {
      let exeption: HttpExeption;
      if (error instanceof HttpExeption) {
        exeption = error;
      } else {
        if (error instanceof ZodError) {
          exeption = new UnprocessableEntity(
            "Unprocessable Entity",
            error.errors[0].message
          );
        } else if (error.name === "JsonWebTokenError") {
          exeption = new BadRequestsException(
            "Bad Request",
            "Token tidak valid!"
          );
        } else if (error.name === "TokenExpiredError") {
          exeption = new UnauthorizedException(
            "Unauthorized",
            "Token sudah kadaluarsa!"
          );
        } else {
          console.error("Unhandled error:", error);
          exeption = new InternalException("Internal Server Error", error);
        }
      }
      next(exeption);
    }
  };
};
