import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app_error";
import { getJwtSecret } from "../config/settings";

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return next(new AppError(401, "Oturum gerekli"));
  try {
    jwt.verify(token, getJwtSecret(), { algorithms: ["HS256"] });
    next();
  } catch {
    next(new AppError(401, "Oturum süresi doldu"));
  }
};
