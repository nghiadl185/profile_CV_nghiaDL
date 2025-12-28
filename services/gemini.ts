
import { GoogleGenAI } from "@google/genai";
import { CVData } from "../types";

export const translateCVData = async (data: CVData): Promise<CVData> => {
  // Fix: Move GoogleGenAI initialization inside the function and use the exact process.env.API_KEY as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Translate the following CV JSON object from English to Vietnamese.
    
    Rules:
    1. Preserve all technical terms that are commonly used in English (e.g., "Flutter", "TypeScript", "React Native", "Backend").
    2. Translate descriptions, summaries, project highlights, and job titles into professional Vietnamese.
    3. Keep the "name", "id", "period", "email", "phone", "location", "imageUrl", and "link" fields exactly as they are.
    4. Return ONLY the JSON object, maintaining the exact schema of the input.
    
    Data to translate:
    ${JSON.stringify(data)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const translatedText = response.text;
    if (!translatedText) throw new Error("No translation received");
    
    return JSON.parse(translatedText) as CVData;
  } catch (error) {
    console.error("AI Translation Error:", error);
    throw error;
  }
};
