import { HttpExeption } from "./root.exception";

export class InternalException extends HttpExeption {
  constructor(status: string, message: string) {
    super(500, status, message);
  }
}
