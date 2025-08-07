import { HttpExeption } from "./root.exception";

export class UnauthorizedException extends HttpExeption {
  constructor(status: string, message: string) {
    super(401, status, message);
  }
}
