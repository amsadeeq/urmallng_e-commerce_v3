import type { Request, Response } from "express";
import { AppError } from "../shared/errors/app-error.js";

export const notFoundMiddleware = (_req: Request, _res: Response) => {
  throw new AppError("NOT_FOUND", "The requested resource was not found.", 404);
};
