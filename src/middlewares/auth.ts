import { Request, Response, NextFunction } from "express";
import * as jwt from "jsonwebtoken";
import { JWT_SECRET_KEY } from "@/secrets";
import { UnauthorizedException } from "@/exceptions/unauthorized.exception";
import { NotFoundException } from "@/exceptions/not-found.exception";
import { getUserByEmail } from "@/modules/users/services/get-user-by-email";
import type { User } from "@prisma/client";
import { ForbiddenException } from "@/exceptions/forbidden.exception";

interface AuthRequest extends Request {
  User: User;
}

export const authMiddleware =
  (roles?: string | string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const authRequest = req as AuthRequest;
    const { authorization } = authRequest.headers;

    if (!authorization) {
      return next(
        new UnauthorizedException(
          "Unauthorized",
          "Token tidak ditemukan, pastikan anda sudah login!"
        )
      );
    }

    const tokenParts = authorization.split(" ");
    if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer") {
      return next(
        new UnauthorizedException("Unauthorized", "Format token tidak valid!")
      );
    }

    const token = tokenParts[1];

    try {
      const jwtDecoded = jwt.verify(token, JWT_SECRET_KEY!) as User;

      const user = await getUserByEmail(jwtDecoded.email);

      if (!user) {
        return next(
          new NotFoundException("Not Found", "Pengguna tidak ditemukan!")
        );
      }

      if (roles) {
        const allowedRoles = Array.isArray(roles) ? roles : [roles];
        if (!allowedRoles.includes(user.role)) {
          return next(
            new ForbiddenException(
              "Unauthorized",
              "Akses ditolak, role tidak diizinkan!"
            )
          );
        }
      }

      authRequest.User = user;
      next();
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        return next(
          new UnauthorizedException("Unauthorized", "Token sudah expired!")
        );
      } else if (error instanceof jwt.JsonWebTokenError) {
        return next(
          new UnauthorizedException("Unauthorized", "Token tidak valid!")
        );
      }

      return next(
        new UnauthorizedException("Unauthorized", "Token tidak valid!")
      );
    }
  };
