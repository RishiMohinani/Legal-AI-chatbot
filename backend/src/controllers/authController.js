import crypto from "crypto";
import User from "../models/User.js";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/authValidator.js";
import { generateToken, cookieOptions } from "../utils/generateToken.js";

export const register = async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { name, email, password } = parsed.data;

  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already in use" });

  const user = await User.create({ name, email, password });
  generateToken(res, user._id);

  res.status(201).json({ id: user._id, name: user.name, email: user.email });
};

export const login = async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  generateToken(res, user._id);
  res.status(200).json({ id: user._id, name: user.name, email: user.email });
};

export const logout = (req, res) => {
  res.clearCookie("token", cookieOptions); // browsers only clear when options match
  res.status(200).json({ message: "Logged out" });
};

export const getMe = async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(200).json({ id: user._id, name: user.name, email: user.email });
};

export const forgotPassword = async (req, res) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { email } = parsed.data;
  const user = await User.findOne({ email });

  // Always respond the same way, whether user exists or not — prevents email enumeration
  if (!user) {
    return res.status(200).json({
      message: "If an account with that email exists, a reset link has been sent.",
    });
  }

  const resetToken = user.generateResetToken();
  await user.save();

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  // TEMPORARY: log the link so you can test without email set up yet
  console.log("Password reset link:", resetUrl);

  // TODO: replace with real email sending later

  res.status(200).json({
    message: "If an account with that email exists, a reset link has been sent.",
  });
};

export const resetPassword = async (req, res) => {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { token, password } = parsed.data;
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  }).select("+resetPasswordToken +resetPasswordExpires");

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired reset link" });
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.status(200).json({ message: "Password reset successful. Please log in." });
};