export class HttpExeption extends Error {
  code: ErrorCodes;
  status: string;
  message: string;

  constructor(code: ErrorCodes, status: string, message: string) {
    super(message);
    this.code = code;
    this.status = status;
    this.message = message;
  }
}

export enum ErrorCodes {
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  INTERNAL_SERVER_ERROR = 500,
  USER_NOT_FOUND = 1001,
  USER_ALREADY_EXISTS = 1002,
  INVALID_PASSWORD = 1003,
  INVALID_EMAIL = 1004,
  UNPROCESSABLE_ENTITY = 422,
  INVALID_TOKEN = 1005,
  SUSPENDED_USER = 1006,
  INACTIVE_USER = 1007,
}
