
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Basic assistant for quick meal ideas using Flash model
 */
export const getSmartSuggestions = async (items: string[]) => {
  if (!items.length) return "Add items to your cart for custom suggestions!";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Items in cart: ${items.join(', ')}. Suggest 1 quick Hyderabadi dish.`,
    });
    return response.text;
  } catch (error) {
    return "Fresh ideas are cooking. Check back soon!";
  }
};

/**
 * High-reasoning assistant with thinkingBudget for complex queries
 */
export const getThinkingAssistantResponse = async (query: string, cartContext: string[]) => {
  try {
    const context = cartContext.length > 0 ? `User's cart: ${cartContext.join(', ')}.` : "";
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `${context}\n\nQuestion: ${query}\n\nProvide a detailed, expert response.`,
      config: {
        thinkingConfig: {
          thinkingBudget: 32768,
        },
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I am thinking deeply but encountered an issue. Please try a simpler question.";
  }
};
