import { HttpExeption } from "./root.exception";

export class UnprocessableEntity extends HttpExeption {
  constructor(status: string, message: string) {
    super(422, status, message);
  }
}
