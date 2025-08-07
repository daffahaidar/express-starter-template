import { HttpExeption } from "./root.exception";

export class NotFoundException extends HttpExeption {
  constructor(status: string, message: string) {
    super(404, status, message);
  }
}
