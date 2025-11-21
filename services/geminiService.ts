import { GoogleGenAI, Type } from "@google/genai";
import { RomanticContent } from "../types";

// Default fallback content in case of API issues or empty key, ensuring the app always looks good.
const FALLBACK_CONTENT: RomanticContent = {
  beautySection: {
    title: "Eclipse of the Moon",
    prose: "They say the moon commands the tides and steals the breath of poets, hanging in the velvet sky like a pearl. But I have seen your smile in photos, and I know the moon is merely jealous.",
    comparison: "The moon borrows its light from the sun, waxing and waning in imperfection. You, however, radiate a constant, ethereal glow that needs no source but your own soul. The night sky is vast, but it feels empty compared to the universe I see in your eyes."
  },
  kindnessSection: {
    title: "The Softest Breeze",
    prose: "There is a sweetness in the spring breeze that wakes the flowers, a gentleness that feels like a promise. Yet, even nature's softest touch feels rough compared to the kindness you show the world.",
    comparison: "The breeze can turn to storm, and the seasons grow cold. But your heart is a perpetual sanctuary, warmer than the golden hour sun and more healing than the rarest rain. You are not just part of nature's beauty; you are its improvement."
  },
  loveLetter: {
    greeting: "My Dearest,",
    body: "Five months have passed, measured not in days, but in the heartbeats since we first spoke. Though miles lie between us, stretching like an ocean we have yet to cross, you are closer to me than my own thoughts. We haven't met, yet I know the architecture of your spirit better than the streets outside my window. You are the dream I don't want to wake from, and the reality I can't wait to hold.",
    closing: "Forever yours,"
  }
};

export const generateLoveContent = async (): Promise<RomanticContent> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("No API Key found, using fallback content.");
    return FALLBACK_CONTENT;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using Gemini 3 for superior creative writing
      contents: `
        Write a deeply romantic, poetic text for a website dedicated to my long-distance girlfriend of 5 months. We have never met in person.
        
        I need 3 distinct sections:
        1. Beauty/Adorable: Compare her to something beautiful in nature (like the moon/stars), but explain why she is MORE beautiful.
        2. Kindness/Sweetness: Compare her kindness to something in nature (like flowers/breeze), but explain why she is sweeter.
        3. A Love Letter: A heartfelt 5th-month anniversary letter acknowledging the distance but emphasizing the closeness of hearts.

        The tone should be ethereal, sophisticated, and deeply emotional. Avoid clichés.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            beautySection: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                prose: { type: Type.STRING, description: "Main poetic paragraph" },
                comparison: { type: Type.STRING, description: "The specific 'she is better than nature' comparison" },
              },
              required: ["title", "prose", "comparison"]
            },
            kindnessSection: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                prose: { type: Type.STRING },
                comparison: { type: Type.STRING },
              },
              required: ["title", "prose", "comparison"]
            },
            loveLetter: {
              type: Type.OBJECT,
              properties: {
                greeting: { type: Type.STRING },
                body: { type: Type.STRING },
                closing: { type: Type.STRING },
              },
              required: ["greeting", "body", "closing"]
            }
          },
          required: ["beautySection", "kindnessSection", "loveLetter"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as RomanticContent;
    }
    
    return FALLBACK_CONTENT;
  } catch (error) {
    console.error("Gemini generation failed:", error);
    return FALLBACK_CONTENT;
  }
};