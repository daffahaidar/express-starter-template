import { HttpExeption } from "./root.exception";

export class ForbiddenException extends HttpExeption {
  constructor(status: string, message: string) {
    super(403, status, message);
  }
}
