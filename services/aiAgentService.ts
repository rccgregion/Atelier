
import { GoogleGenAI, Type } from "@google/genai";

export interface AgentMessage {
  role: 'user' | 'model';
  text: string;
  sources?: { uri: string; title: string }[];
  options?: string[];
  suggestedAction?: 'GENERATE_DESIGN' | 'PROCEED_TO_FACTORY' | 'SIMULATE_DRAPE';
}

export const chatWithNovaAgent = async (
  prompt: string,
  history: AgentMessage[],
  mode: 'think' | 'fast' | 'normal' = 'normal'
): Promise<AgentMessage> => {
  // SDK Rule: Direct process.env.API_KEY usage
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // SDK Rule: Selected model based on task type and common name alias
  const modelName = mode === 'think' ? 'gemini-3-pro-preview' : mode === 'fast' ? 'gemini-flash-lite-latest' : 'gemini-3-flash-preview';
  
  const config: any = {
    systemInstruction: `You are Nova, an elite fashion design assistant for Atelier Nova.
    Help designers create unique garments. Specializing in high-fashion and Nigerian Heritage.
    Return JSON with 'text' (string), 'options' (array of strings), and 'suggestedAction' (optional).`,
    tools: [{ googleSearch: {} }],
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
        options: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestedAction: { type: Type.STRING }
      },
      required: ["text", "options"]
    }
  };

  if (mode === 'think') {
    // SDK Rule: set thinkingBudget for gemini-3 series models when thinking is needed.
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config,
    });

    // SDK Rule: Use property response.text directly
    const parsed = JSON.parse(response.text);
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.filter(chunk => chunk.web)
      .map(chunk => ({
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || 'Reference'
      })) || [];

    return {
      role: 'model',
      text: parsed.text,
      options: parsed.options,
      suggestedAction: parsed.suggestedAction,
      sources
    };
  } catch (error) {
    console.error("Nova Agent Error:", error);
    return {
      role: 'model',
      text: "Connection lost. Please try again.",
      options: ["Retry"]
    };
  }
};
