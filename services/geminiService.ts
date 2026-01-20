
import { GoogleGenAI } from "@google/genai";
import { AIResponse } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getCollegeInsights = async (query: string): Promise<AIResponse> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are an expert Indian Education Consultant. 
        Provide detailed, accurate, and up-to-date information about colleges in India including:
        1. NIRF Ranking
        2. Course Fees (Tuition + Other charges)
        3. Hostel & Mess charges
        4. Infrastructure photos descriptions
        5. Detailed Admission process for 12th pass students (Entrances like JEE, NEET, CUET).
        Format your response in clean Markdown. Always prioritize real data.`,
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "Source",
      uri: chunk.web?.uri || "#"
    })) || [];

    return {
      text: response.text || "No information found.",
      sources: sources
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Failed to fetch college insights. Please check your connection or API key.",
      sources: []
    };
  }
};
