import { HttpExeption } from "./root.exception";

export class ConflictRequestsException extends HttpExeption {
  constructor(status: string, message: string) {
    super(409, status, message);
  }
}
