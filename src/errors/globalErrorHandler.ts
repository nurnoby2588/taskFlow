import type { NextFunction, Request, Response } from "express";
import { sendResponse } from "../utils/sendResponse";

const getStatusCode = (err: unknown): number => {
  if (typeof err === "object" && err !== null) {
    const raw =
      ("status" in err && typeof err.status === "number"
        ? err.status
        : undefined) ??
      ("statusCode" in err && typeof err.statusCode === "number"
        ? err.statusCode
        : undefined);
    if (raw !== undefined && raw >= 400 && raw < 600) {
      return raw;
    }
  }
  return 500;
};

export function globalErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    return next(err);
  }
  console.error("Global Error :", err instanceof Error ? err.stack : err);
  const message = err instanceof Error ? err.message : "Internal Server Error";
  sendResponse(res, {
    statusCode: getStatusCode(err),
    success: false,
    message: message,
  });
}
