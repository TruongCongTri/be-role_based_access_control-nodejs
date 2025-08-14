export class AppError extends Error {
  public statusCode: number;
  public errorCode?: string | number;

  constructor(message: string, statusCode = 400, errorCode?: string | number) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;

    // Maintain proper stack trace (only in V8 engines)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = this.constructor.name || "AppError";
  }
}
