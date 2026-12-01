import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: "Too many attempts, try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});
export const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,
  message: { message: "Too many messages, slow down a bit" },
  standardHeaders: true,
  legacyHeaders: false,
});