
import { GoogleGenAI, Type } from "@google/genai";
import { SearchDirection, WordEntry } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const wordEntrySchema = {
  type: Type.OBJECT,
  properties: {
    arabic: {
      type: Type.STRING,
      description: 'The word in Arabic.'
    },
    ezidi: {
      type: Type.STRING,
      description: 'The word in the Ezidi dialect of Kurdish (Kurmanji).'
    },
    example: {
      type: Type.STRING,
      description: 'A simple example sentence using one of the words.'
    },
  },
  required: ['arabic', 'ezidi', 'example']
};

export const fetchDictionaryEntries = async (
  query: string,
  direction: SearchDirection,
  isCategory: boolean = false
): Promise<WordEntry[]> => {
  const sourceLanguage = direction === SearchDirection.ARABIC_TO_EZIDI ? 'Arabic' : 'Ezidi';
  const targetLanguage = direction === SearchDirection.ARABIC_TO_EZIDI ? 'Ezidi' : 'Arabic';

  let prompt = '';
  if (isCategory) {
    prompt = `You are an expert linguist specializing in Arabic and the Ezidi dialect of Kurdish (Kurmanji). Your task is to function as a dictionary. Generate a list of 5 common words related to the category "${query}". For each word, provide the Arabic term, the Ezidi translation, and a simple example sentence. Respond ONLY with a JSON array of objects matching the specified schema.`;
  } else {
    prompt = `You are an expert linguist specializing in Arabic and the Ezidi dialect of Kurdish (Kurmanji). Your task is to function as a dictionary. The user will provide a word in either Arabic or Ezidi. Translate the word "${query}" from ${sourceLanguage} to ${targetLanguage}. Provide the original word, its translation, and a simple example sentence using the word. Respond ONLY with a JSON array containing a single object matching the specified schema. If the word is unknown, return an empty array.`;
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: wordEntrySchema
        },
      },
    });

    const jsonString = response.text;
    if (!jsonString) {
        console.error("Gemini API returned an empty response.");
        return [];
    }

    const parsedJson = JSON.parse(jsonString);
    
    // Ensure the response is always an array
    if (Array.isArray(parsedJson)) {
        return parsedJson;
    } else if (typeof parsedJson === 'object' && parsedJson !== null) {
        return [parsedJson];
    }

    return [];

  } catch (error) {
    console.error("Error fetching dictionary entries from Gemini:", error);
    throw new Error("Failed to get a valid response from the dictionary AI. Please try again.");
  }
};
