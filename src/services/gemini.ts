import { GoogleGenAI } from "@google/genai";

// Function to get AI instance with dynamic key
export const getAI = (apiKey?: string) => {
  const key = apiKey || process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("API Key is missing. Please add it in Settings.");
  }
  return new GoogleGenAI({ apiKey: key });
};

// Keep a default instance for backward compatibility if needed, but prefer getAI
export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'dummy' });

export const MODELS = {
  search: "gemini-2.5-flash",
  maps: "gemini-2.5-flash",
  chat: "gemini-2.5-flash",
  code: "gemini-2.5-pro",
  fast: "gemini-2.5-flash-lite",
  imageGen: "gemini-2.5-flash",
  vision: "gemini-2.5-flash",
  voice: "gemini-2.5-flash",
};

