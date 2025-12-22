import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GeneratedProduct, UserInput } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PRODUCT_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "A creative, cute fantasy name for the product" },
    description: { type: Type.STRING, description: "A whimsical description of the product in MEOWACC style" },
    flavorProfile: { type: Type.STRING, description: "Description of how it tastes (e.g. 'Stardust and Strawberries')" },
    magicEffect: { type: Type.STRING, description: "A playful magical side effect of eating it" },
    nutritionFacts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          value: { type: Type.STRING }
        }
      },
      description: "Fun fantasy nutrition facts (e.g., 'Cuteness: 100%', 'Moonbeams: 5g')"
    }
  },
  required: ["name", "description", "flavorProfile", "magicEffect", "nutritionFacts"]
};

export const generateProductDetails = async (input: UserInput): Promise<GeneratedProduct> => {
  const prompt = `
    Create a fantasy food product description based on these inputs:
    Base Item: ${input.baseItem}
    Vibe: ${input.vibe}
    Color Palette: ${input.colorPalette}

    The style should be "MEOWACC": playful, kawaii-tech, cozy, Y2K aesthetic, soft and whimsical.
    Make the tone friendly, emotionally warm, and slightly magical.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: PRODUCT_SCHEMA,
    }
  });

  const text = response.text;
  if (!text) throw new Error("No text returned from Gemini");
  
  return JSON.parse(text) as GeneratedProduct;
};

export const generateProductImage = async (product: GeneratedProduct, input: UserInput): Promise<string> => {
  const imagePrompt = `
    A high-quality, 3D render of a cute fantasy food packaging design for "${product.name}".
    
    Product Description: ${product.description}
    Base Item: ${input.baseItem}
    
    Style: MEOWACC (Pastel Y2K, Kawaii-Tech, Cozy, Soft).
    
    Visual Details:
    - Soft pastel colors: ${input.colorPalette}
    - Packaging shape: Rounded, bubbly, perhaps with cat ear details on the box or lid.
    - Texture: Matte plastic or frosted glass, slightly glowing.
    - Decorations: Holographic stickers, sparkles, paw prints, soft gradients.
    - Lighting: Dreamy, soft studio lighting, slight bloom effect.
    - Background: Abstract pastel clouds or a cozy desk setup.
    - No text on the box, just cute symbols and abstract designs.
    
    The image should feel like a collectible item from a cozy midnight internet shop.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: imagePrompt }]
    }
  });

  // Extract image from response
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated");
};