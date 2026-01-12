
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getHikingAdvice = async (history: ChatMessage[], prompt: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are an expert hiking guide and outdoor enthusiast. You provide safe, helpful, and inspiring advice about trails, gear, and wilderness safety. Keep responses concise and use a friendly tone. If asked about specific trails, offer detailed info like distance and elevation gain if known.",
      },
    });

    // Feed history into the chat (excluding the current prompt)
    // Note: The GenAI SDK handles history internally if we use the same chat instance, 
    // but here we create a new one for statelessness or we can manually manage history.
    // For simplicity, we just send the current message.
    const response = await chat.sendMessage({ message: prompt });
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Could not connect to your AI hiking guide. Please check your connection.";
  }
};
