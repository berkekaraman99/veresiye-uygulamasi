import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { Router } from "express";
import * as yup from "yup";
import { asyncHandler } from "../utils/async_handler";
import { validate } from "../middleware/validate";
import { AppError } from "../utils/app_error";
import {
  getJwtSecret,
  getPasswordHash,
  isPasswordSet,
  setPasswordHash,
} from "../config/settings";

const authLimiter = rateLimit({ windowMs: 60_000, limit: 5 });

export const loginSchema = yup.object({ password: yup.string().required() });

export const setupSchema = yup.object({
  password: yup
    .string()
    .min(8, "Parola en az 8 karakter olmalı")
    .max(72, "Parola en fazla 72 karakter olabilir") // bcrypt ilk 72 baytı kullanır
    .required("Parola gerekli"),
});

const signToken = () =>
  jwt.sign({ role: "owner" }, getJwtSecret(), {
    algorithm: "HS256",
    expiresIn: "12h",
  });

const AuthRoutes: Router = Router();

// Frontend login ekranı önce bunu sorar: parola belirlenmiş mi?
AuthRoutes.get("/status", (_req, res) => {
  res.json({ configured: isPasswordSet() });
});

// İlk kurulum: yalnızca henüz parola yokken çalışır.
AuthRoutes.post(
  "/setup",
  authLimiter,
  validate(setupSchema),
  asyncHandler(async (req, res) => {
    if (isPasswordSet()) throw new AppError(409, "Parola zaten belirlenmiş");
    setPasswordHash(await bcrypt.hash(req.body.password, 12));
    res.status(201).json({ token: signToken() });
  }),
);

AuthRoutes.post(
  "/login",
  authLimiter,
  validate(loginSchema),
  asyncHandler(async (req, res) => {
    const hash = getPasswordHash();
    if (!hash) throw new AppError(409, "Önce bir parola belirlemelisiniz");
    const ok = await bcrypt.compare(req.body.password, hash);
    if (!ok) throw new AppError(401, "Parola hatalı");
    res.json({ token: signToken() });
  }),
);

export default AuthRoutes;
