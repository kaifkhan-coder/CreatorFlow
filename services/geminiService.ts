
import { GoogleGenAI, Type } from "@google/genai";
import { Trend } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this example, we'll throw an error if the key is missing.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const fetchTrendingTopics = async (): Promise<Trend[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 5 current trending topics for YouTube Shorts and TikTok. For each topic, provide a short, catchy title and a one-sentence description. These should be actionable ideas for a content creator.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "The catchy title of the trend.",
              },
              description: {
                type: Type.STRING,
                description: "A one-sentence description of the trend.",
              },
            },
            required: ["title", "description"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const trends: Trend[] = JSON.parse(jsonText);
    return trends;
  } catch (error) {
    console.error("Error fetching trending topics:", error);
    throw new Error("Failed to fetch trending topics from AI. Please check your API key and try again.");
  }
};
