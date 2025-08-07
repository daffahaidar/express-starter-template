import { Request, Response } from "express";
import { BadRequestsException } from "@/exceptions/bad-request.exception";
import { getUserByEmail } from "@/modules/users/services/get-user-by-email";
import { NotFoundException } from "@/exceptions/not-found.exception";
import * as jwt from "jsonwebtoken";
import { JWT_SECRET_KEY } from "@/secrets";
import type { User } from "@prisma/client";

export const refreshTokenController = async (req: Request, res: Response) => {
  const { refresh_token } = req.body;

  if (!refresh_token) {
    throw new BadRequestsException("Bad Request", "Masukan token anda!");
  }

  const jwtDecoded: any = jwt.verify(refresh_token, JWT_SECRET_KEY) as User;

  const user = await getUserByEmail(jwtDecoded.email);

  if (!user) {
    throw new NotFoundException("Not Found", "Pengguna tidak ditemukan!");
  }

  const payload = {
    ...user,
    password: "**********",
  };

  const tokenExpiresIn = 60 * 60;
  const tokenIdle = tokenExpiresIn * 2;

  const token = jwt.sign(payload, JWT_SECRET_KEY, {
    expiresIn: tokenExpiresIn,
  });
  const newRefreshToken = jwt.sign(payload, JWT_SECRET_KEY, {
    expiresIn: tokenIdle,
  });

  res.status(200).json({
    code: 200,
    status: "Success",
    message: "Berhasil memperbarui token!",
    data: {
      token,
      refresh_token: newRefreshToken,
    },
  });
};
