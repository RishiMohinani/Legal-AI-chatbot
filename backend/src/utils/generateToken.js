import jwt from "jsonwebtoken";

const isProd = process.env.NODE_ENV === "production";

// "none" so the cookie is sent when frontend and API live on different domains (requires secure)
export const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
};

export const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
};
