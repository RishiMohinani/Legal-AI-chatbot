import { z } from "zod";

export const sendMessageSchema = z.object({
  content: z.string().min(1).max(2000),
  chatId: z.string().regex(/^[a-f\d]{24}$/i).optional(),
});