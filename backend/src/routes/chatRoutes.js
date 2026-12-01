import express from "express";
import mongoose from "mongoose";
import { sendMessage, getUserChats, getChatById, deleteChat } from "../controllers/chatController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { chatLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.use(protect);

router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Chat not found" });
  next();
});

router.post("/message", chatLimiter, sendMessage);
router.get("/", getUserChats);
router.get("/:id", getChatById);
router.delete("/:id", deleteChat);

export default router;