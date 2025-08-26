import { GoogleGenAI, Type } from "@google/genai";
import type { Projection } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const projectionSchema = {
  type: Type.OBJECT,
  properties: {
    year1: {
      type: Type.NUMBER,
      description: "Estimated average annual return for year 1 in percent.",
    },
    year2: {
      type: Type.NUMBER,
      description: "Estimated average annual return for year 2 in percent.",
    },
    year3: {
      type: Type.NUMBER,
      description: "Estimated average annual return for year 3 in percent.",
    },
  },
  required: ["year1", "year2", "year3"],
};

export const getReturnProjections = async (fundName: string): Promise<Projection | null> => {
  if (!API_KEY) {
    console.error("Gemini API call skipped: API_KEY is not available.");
    // Return mock data if API key is not available
    await new Promise(resolve => setTimeout(resolve, 1000));
    const mockReturn = 8 + (fundName.length % 5) - 2; // pseudo-random
    return {
      year1: mockReturn,
      year2: mockReturn + 1.5,
      year3: mockReturn + 2.5
    };
  }

  try {
    const prompt = `Analyze the mutual fund named "${fundName}". Based on its name, implied category (e.g., index, large-cap, mid-cap, PSU), and assuming a moderate market outlook, provide estimated average annual percentage returns for the next 1, 2, and 3 years. Respond only with a JSON object that matches the provided schema. Do not include any explanatory text or markdown formatting.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: projectionSchema,
        temperature: 0.3,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);
    
    // Validate the parsed JSON structure
    if (
      typeof parsedJson.year1 === 'number' &&
      typeof parsedJson.year2 === 'number' &&
      typeof parsedJson.year3 === 'number'
    ) {
      return parsedJson as Projection;
    } else {
      console.error("Parsed JSON does not match Projection type:", parsedJson);
      return null;
    }
  } catch (error) {
    console.error(`Error fetching projections for ${fundName}:`, error);
    return null;
  }
};

export const getOverallReturnProjections = async (fundNames: string[]): Promise<Projection | null> => {
  if (!API_KEY) {
    console.error("Gemini API call skipped: API_KEY is not available.");
    // Mock data for overall projection
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      year1: 9.5,
      year2: 11.0,
      year3: 12.5
    };
  }

  try {
    const fundsList = fundNames.join(', ');
    const prompt = `Analyze a mutual fund portfolio consisting of the following funds: ${fundsList}. Based on the diversification across large-cap, mid-cap, index funds, and PSU equity, and assuming a moderate market outlook, provide estimated average annual percentage returns for the entire portfolio for the next 1, 2, and 3 years. Respond only with a JSON object that matches the provided schema. Do not include any explanatory text or markdown formatting.`;
      
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: projectionSchema,
        temperature: 0.3,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);
    
    if (
      typeof parsedJson.year1 === 'number' &&
      typeof parsedJson.year2 === 'number' &&
      typeof parsedJson.year3 === 'number'
    ) {
      return parsedJson as Projection;
    } else {
      console.error("Parsed JSON does not match Projection type:", parsedJson);
      return null;
    }

  } catch (error) {
      console.error(`Error fetching overall portfolio projections:`, error);
      return null;
  }
}