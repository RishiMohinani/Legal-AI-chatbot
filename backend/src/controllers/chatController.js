import Chat from "../models/Chat.js";
import { sendMessageSchema } from "../validators/chatValidator.js";
import { getLegalAIResponse } from "../services/aiService.js";

export const sendMessage = async (req, res) => {
  const parsed = sendMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
  }

  const { content, chatId } = parsed.data;
  const userId = req.user.userId;

  let chat;
  if (chatId) {
    chat = await Chat.findOne({ _id: chatId, user: userId });
    if (!chat) return res.status(404).json({ message: "Chat not found" });
  } else {
    chat = new Chat({ user: userId, messages: [] }); // saved only after the AI replies
  }

  chat.messages.push({ role: "user", content });

  const aiReply = await getLegalAIResponse(chat.messages);

  chat.messages.push({ role: "assistant", content: aiReply });

  if (chat.messages.length === 2) {
    chat.title = content.slice(0, 40);
  }

  await chat.save();

  res.status(200).json({ chatId: chat._id, reply: aiReply, messages: chat.messages });
};

export const getUserChats = async (req, res) => {
  const chats = await Chat.find({ user: req.user.userId })
    .select("title createdAt updatedAt")
    .sort({ updatedAt: -1 });
  res.status(200).json(chats);
};

export const getChatById = async (req, res) => {
  const chat = await Chat.findOne({ _id: req.params.id, user: req.user.userId });
  if (!chat) return res.status(404).json({ message: "Chat not found" });
  res.status(200).json(chat);
};

export const deleteChat = async (req, res) => {
  const chat = await Chat.findOneAndDelete({ _id: req.params.id, user: req.user.userId });
  if (!chat) return res.status(404).json({ message: "Chat not found" });
  res.status(200).json({ message: "Chat deleted" });
};