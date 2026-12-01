import axiosInstance from "./axiosInstance";

export const sendMessage = async ({ content, chatId }) => {
  const payload = chatId ? { content, chatId } : { content };
  const res = await axiosInstance.post("/chat/message", payload);
  return res.data;
};

export const getUserChats = async () => {
  const res = await axiosInstance.get("/chat");
  return res.data;
};

export const getChatById = async (chatId) => {
  const res = await axiosInstance.get(`/chat/${chatId}`);
  return res.data;
};

export const deleteChat = async (chatId) => {
  const res = await axiosInstance.delete(`/chat/${chatId}`);
  return res.data;
};