import express, { Express, Response, Request } from "express";
import { BASE_URL, PORT } from "@/secrets";
import rootRouter from "@/routes";
import { PrismaClient } from "@prisma/client";
import { errorMiddleware } from "@/middlewares/error";
import cors from "cors";

const app: Express = express();

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
    message: "Selamat Datang di API Server",
    mode: process.env.NODE_ENV?.toString() || "development",
  });
});

app.use("/public", express.static("public"));
app.use("/api/v1", rootRouter);

app.use((req: Request, res: Response) => {
  const endpoint = req.originalUrl;
  res.status(404).json({
    code: 404,
    status: "Not Found",
    message: `Endpoint GET API ${
      BASE_URL + endpoint
    } tidak ditemukan! Periksa kembali Endpoint yang anda tuju!`,
  });
});

export const prismaClient = new PrismaClient({
  // log: ["query"],
  errorFormat: "pretty",
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.info(`===================================`);
  console.info(`🚀 Aplikasi Berjalan Pada Port ${PORT}`);
  console.info(
    `${
      process.env.NODE_ENV?.toString() === "production" ? "🟢" : "🟠"
    } Berjalan dengan mode ${process.env.NODE_ENV?.toString().toUpperCase()}`
  );
  console.info(`===================================`);
});
