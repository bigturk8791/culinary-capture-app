import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

// This allows the API key to be set in a separate, un-versioned config.js file
declare global {
  interface Window {
    GEMINI_API_KEY?: string;
  }
}

if (!window.GEMINI_API_KEY) {
    // This provides a helpful error if the config.js file is missing or misconfigured.
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = 'position:fixed;top:0;left:0;width:100%;padding:20px;background-color:#f8d7da;color:#721c24;text-align:center;font-family:sans-serif;z-index:9999;';
    errorDiv.textContent = 'Configuration Error: API Key is missing. Please create a config.js file with your key.';
    document.body.prepend(errorDiv);
    throw new Error("API_KEY not found. Make sure you have created a config.js file with your API key.");
}

const ai = new GoogleGenAI({ apiKey: window.GEMINI_API_KEY });


const RECIPE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The title of the recipe." },
    description: { type: Type.STRING, description: "A brief, enticing description of the dish." },
    category: { type: Type.STRING, description: "A single, relevant category for the recipe (e.g., 'Dinner', 'Dessert', 'Breakfast', 'Appetizer'). If not obvious, infer one." },
    prepTime: { type: Type.STRING, description: "Preparation time, e.g., '15 minutes'. If not found, estimate it." },
    cookTime: { type: Type.STRING, description: "Cooking time, e.g., '30 minutes'. If not found, estimate it." },
    servings: { type: Type.STRING, description: "Number of servings the recipe makes, e.g., '4-6 people'. If not found, state 'Not specified'." },
    ingredients: {
      type: Type.ARRAY,
      description: "List of ingredients.",
      items: {
        type: Type.OBJECT,
        properties: {
          quantity: { type: Type.STRING, description: "The amount of the ingredient, e.g., '2', '1/2', '1-2'." },
          unit: { type: Type.STRING, description: "The unit of measurement, e.g., 'cups', 'tbsp', 'grams'. Can be empty string if not applicable." },
          name: { type: Type.STRING, description: "The name of the ingredient, e.g., 'all-purpose flour'." },
        },
        required: ["quantity", "unit", "name"]
      }
    },
    instructions: {
      type: Type.ARRAY,
      description: "Step-by-step cooking instructions.",
      items: {
        type: Type.STRING,
        description: "A single step in the recipe."
      }
    },
    imageUrl: { type: Type.STRING, description: "The direct, absolute URL to the main high-quality image of the finished dish from the webpage. Look for the 'og:image' meta tag first. If not found, find the most prominent recipe image. The URL should end in .jpg, .png, .webp, or similar. If no suitable image is found, return an empty string." }
  },
  required: ["title", "description", "category", "ingredients", "instructions", "prepTime", "cookTime", "servings", "imageUrl"]
};


const parseAndProcessRecipe = (text: string): Omit<Recipe, 'id'> => {
  try {
    const cleanedText = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleanedText);
    
    // Basic validation to ensure the parsed object looks like a recipe
    if (!parsed.title || !parsed.ingredients || !parsed.instructions) {
      throw new Error("Parsed JSON is missing required recipe fields.");
    }
    return parsed;
  } catch (e) {
    console.error("Failed to parse recipe JSON:", e);
    throw new Error("The AI returned a response that was not in the expected format. Please try again.");
  }
};

const getRecipeFromAI = async (promptParts: any[]): Promise<Omit<Recipe, 'id'>> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts: promptParts },
        config: {
            responseMimeType: "application/json",
            responseSchema: RECIPE_SCHEMA,
            temperature: 0.2
        },
    });

    return parseAndProcessRecipe(response.text);
};


export const extractRecipeFromUrl = async (url: string): Promise<Omit<Recipe, 'id'>> => {
  const prompt = `You are an expert recipe parser. Extract the full recipe from the following URL: ${url}. Provide all details including title, description, a suitable category, prep time, cook time, servings, ingredients (with quantity, unit, and name), step-by-step instructions, and the URL of the main recipe image.`;
  return getRecipeFromAI([{ text: prompt }]);
};