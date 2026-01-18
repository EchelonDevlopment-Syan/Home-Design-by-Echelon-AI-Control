import { GoogleGenAI } from "@google/genai";
import { House } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBookDescription = async (house: House): Promise<string> => {
  try {
    const prompt = `
      You are an architectural writer for a high-end coffee table book titled "SDI Drafting: A Decade of Design".
      Write a sophisticated, engaging, and elegant 1-paragraph description (approx 60-80 words) for the following house:
      
      Name: ${house.name}
      Style: ${house.stats.style}
      Size: ${house.stats.sqFt} sq ft
      Bedrooms: ${house.stats.bedrooms}
      Bathrooms: ${house.stats.bathrooms}
      Year Drawn: ${house.yearDrawn}
      
      Focus on the flow, lifestyle, and architectural merit. Do not mention prices or locations. Keep the tone inspiring.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text || "Description currently unavailable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Experience the elegance of this custom-designed home, featuring spacious living areas and meticulous attention to detail.";
  }
};