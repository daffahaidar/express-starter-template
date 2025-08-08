import { Request, Response } from "express";
import { loginSchema } from "../validators/login";
import { compareSync } from "bcrypt";
import { BadRequestsException } from "@/exceptions/bad-request.exception";
import { getUserByEmail } from "@/modules/users/services/get-user-by-email";
import { NotFoundException } from "@/exceptions/not-found.exception";
import * as jwt from "jsonwebtoken";
import { JWT_SECRET_KEY } from "@/secrets";

export async function loginController(req: Request, res: Response) {
  const parseResult = loginSchema.safeParse(req.body);

  if (!parseResult.success) {
    const errors = parseResult.error.errors
      .map((err) => err.message)
      .join(", ");
    throw new BadRequestsException("Bad Request", errors);
  }

  const existingUser = await getUserByEmail(parseResult.data.email);

  if (!existingUser) {
    throw new NotFoundException("Not Found", "Email belum terdaftar!");
  }

  const isPasswordValid = compareSync(
    parseResult.data.password,
    existingUser.password
  );

  if (!isPasswordValid) {
    throw new BadRequestsException("Bad Request", "Password tidak cocok!");
  }

  const responseData = {
    ...existingUser,
    password: "********",
  };

  const tokenExpiresIn = 60 * 60;
  const tokenIdle = tokenExpiresIn * 2;

  const accessToken = jwt.sign(responseData, JWT_SECRET_KEY, {
    expiresIn: tokenExpiresIn,
  });

  const refreshToken = jwt.sign(responseData, JWT_SECRET_KEY, {
    expiresIn: tokenIdle,
  });

  res.status(200).json({
    code: 200,
    status: "Success",
    message: "Berhasil Login!",
    data: {
      ...responseData,
      accessToken,
      refreshToken,
      tokenExpiresIn,
    },
  });
}
