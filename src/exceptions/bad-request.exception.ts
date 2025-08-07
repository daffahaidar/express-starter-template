import { HttpExeption } from "./root.exception";

export class BadRequestsException extends HttpExeption {
  constructor(status: string, message: string) {
    super(400, status, message);
  }
}
