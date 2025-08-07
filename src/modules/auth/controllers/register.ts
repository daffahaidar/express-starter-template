import { Request, Response } from "express";
import { register } from "../services/register";
import { registerSchema } from "../validators/register";
import { hashSync } from "bcrypt";
import { BadRequestsException } from "@/exceptions/bad-request.exception";
import { getUserByEmail } from "@/modules/users/services/get-user-by-email";
import { ConflictRequestsException } from "@/exceptions/conflict.exception";

export async function registerController(req: Request, res: Response) {
  const parseResult = registerSchema.safeParse(req.body);

  if (!parseResult.success) {
    const errors = parseResult.error.errors
      .map((err) => err.message)
      .join(", ");
    throw new BadRequestsException("Bad Request", errors);
  }

  const existingUser = await getUserByEmail(parseResult.data.email);

  if (existingUser) {
    throw new ConflictRequestsException("Conflict", "Email sudah terdaftar!");
  }

  parseResult.data.password = hashSync(parseResult.data.password, 10);

  const userData = await register(parseResult.data);

  const responseData = {
    ...userData,
    password: "********",
  };

  res.status(201).json({
    code: 201,
    status: "Success",
    message: "Berhasil ",
    data: responseData,
  });
}
