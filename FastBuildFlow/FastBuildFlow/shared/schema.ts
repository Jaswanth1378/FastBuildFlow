import { z } from "zod";

// This file is kept for future extensibility if needed
// Currently, the AI Voice Assistant uses localStorage for client-side data persistence

export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export const chatRequestSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['system', 'user', 'assistant']),
    content: z.string(),
  })),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
