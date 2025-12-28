
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

export const getGeminiResponse = async (history: Message[], prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Format history for the chat
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are the AI assistant for Nubien, a next-gen AI Studio. You are professional, visionary, and helpful. You help visitors understand how Nubien uses AI-driven solutions to redefine the future. Keep responses concise and inspiring.",
    },
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};
