
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getAIRecommendation = async (userBudget: number, userPreference: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User has a budget of Rp ${userBudget} and wants: ${userPreference}. Recommend whether they should buy an account or use Joki services at YazzStore. Be persuasive and professional like a pro gamer shop owner. Keep it short.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf, asisten AI sedang beristirahat. Silakan hubungi admin langsung via WhatsApp.";
  }
};
