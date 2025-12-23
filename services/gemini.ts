
import { GoogleGenAI } from "@google/genai";

/**
 * Service to interact with Google Gemini AI for travel advice.
 * Adheres to @google/genai coding guidelines.
 */
export async function getTravelAdvice(prompt: string, history: { role: string, parts: { text: string }[] }[] = []) {
  // Initialize AI directly with the environment variable as per security guidelines
  // Note: For local Vite development, ensure you map import.meta.env.VITE_API_KEY if needed.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    You are a world-class AI travel mentor and consultant for "WanderLust".
    Your goal is to help users plan trips, suggest destinations, provide budget advice, and weather information.
    Be professional, inspiring, and concise. 
    If asked about bookings, mention that you can help them navigate the platform's destination list.
    Try to suggest destinations based on current trends or user preferences if shared.
    Use Markdown for formatting if helpful.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
      },
    });

    // Extract text using the property (not method) as per SDK guidelines
    return response.text || "I'm sorry, I couldn't process that request right now. How else can I help you plan your journey?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The travel intelligence engine is currently refueling. Please try again in a moment!";
  }
}
