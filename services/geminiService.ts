
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { GarmentConfig, SustainableSupplier, DesignDNA, DigitalTwinData } from "../types";

export interface PatternSearchResult {
  description: string;
  name: string;
  sources: { uri: string; title: string }[];
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export const searchPatternImprints = async (query: string): Promise<PatternSearchResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `SYSTEM: Research textile database.
    USER INPUT: [ ${query.replace(/[\[\]]/g, '')} ]
    TASK: Find detailed information about the textile pattern or print style.`,
    config: { tools: [{ googleSearch: {} }] },
  });
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.filter(chunk => chunk.web)
    .map(chunk => ({
      uri: chunk.web?.uri || '',
      title: chunk.web?.title || 'Fashion Source'
    })) || [];

  return {
    description: response.text || '',
    name: query,
    sources
  };
};

export const generatePatternSpec = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const fullPrompt = `ULTRA-HIGH RESOLUTION 8K textile design spec. 
  ### STYLE PARAMETERS START ###
  ${prompt.replace(/###/g, '')}
  ### STYLE PARAMETERS END ###
  Focus: Tileable, architectural pattern, professional fashion embroidery or fabric print design. 
  Technical: Sharp contrast, clean background, textile texture visible, no humans or clothing, just the pattern swatch.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [{ parts: [{ text: fullPrompt }] }],
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data");
  } catch (error) {
    console.error("Pattern Synthesis Error:", error);
    return `https://picsum.photos/seed/${Math.random()}/800/800`;
  }
};

/**
 * Enterprise Feature: Volumetric Physics & Weight Telemetry
 */
export const simulateFabricPhysics = async (config: GarmentConfig, imageBase64: string): Promise<{ weightGrams: number; structuralScore: number; physicsReport: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const data = imageBase64.split(',')[1] || imageBase64;

  const prompt = `### TASK: VOLUMETRIC WEIGHT & PHYSICS TELEMETRY ###
  Analyze the provided design silhouette for Maison: ${config.maison}.
  Apply physics simulation for fabric: ${config.fabric}.
  
  REQUIRED JSON OUTPUT:
  {
    "weightGrams": "number",
    "structuralScore": "number 0-100",
    "physicsReport": "Technical analysis of drape and gravity stability"
  }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { data, mimeType: 'image/png' } },
        { text: prompt }
      ]
    },
    config: { 
      responseMimeType: "application/json",
      thinkingConfig: { thinkingBudget: 16000 }
    }
  });

  try {
    const result = JSON.parse(response.text || '{}');
    return {
      weightGrams: Number(result.weightGrams) || 850,
      structuralScore: Number(result.structuralScore) || 85,
      physicsReport: result.physicsReport || "Simulation stable."
    };
  } catch (e) {
    return { weightGrams: 900, structuralScore: 80, physicsReport: "Default physics applied." };
  }
};

/**
 * Enterprise Feature: Digital Product Passport (DPP) Generator
 */
export const generateDigitalTwin = async (config: GarmentConfig, dna: DesignDNA): Promise<DigitalTwinData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate a Digital Product Passport (DPP) compliant JSON for a luxury garment.
  Maison: ${config.maison}
  Design Specs: ${JSON.stringify(config)}
  DNA Analysis: ${JSON.stringify(dna)}
  
  REQUIRED: Calculate realistic environmental metrics and DETAILED material composition map (totaling 100%).
  
  SCHEMA:
  {
    "dppId": "unique hex ID",
    "carbonScore": "number (kg CO2e)",
    "waterUsage": "number (liters)",
    "circularityIndex": "number 0-100",
    "structuralIntegrity": "number 0-100",
    "lifeCycleWashes": "number",
    "compositionMap": [{"material": "string", "percentage": "number"}],
    "complianceStatus": "Verified"
  }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });

  const parsed = JSON.parse(response.text || '{}');
  return {
    ...parsed,
    auraTxHash: `0x${Math.random().toString(16).slice(2, 42)}`, 
    estimatedWeight: 800 
  };
};

export const findSustainableSuppliers = async (fabric: string, color: string): Promise<SustainableSupplier[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Find 3 sustainable and premium fabric suppliers/mills that specialize in ${fabric} (specifically looking for ${color} options). 
  Focus on high-end textile manufacturers with strong ESG credentials. 
  Provide environmental impact per KG of fabric.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            material: { type: Type.STRING },
            leadTime: { type: Type.STRING },
            sustainabilityScore: { type: Type.NUMBER },
            co2PerKg: { type: Type.NUMBER },
            waterPerKg: { type: Type.NUMBER },
            website: { type: Type.STRING },
            location: { type: Type.STRING },
            rating: { type: Type.NUMBER }
          },
          required: ["name", "material", "website", "sustainabilityScore", "co2PerKg", "waterPerKg"]
        }
      }
    }
  });

  try {
    const rawJson = JSON.parse(response.text || '[]');
    return rawJson.map((item: any, idx: number) => ({
      ...item,
      id: item.id || `AI-SUP-${idx}`,
      rating: item.rating || 4.5,
      location: item.location || 'Global Archive'
    }));
  } catch (e) {
    return [];
  }
};

export const analyzeDesignDNA = async (imageBase64: string, heritageImageBase64?: string): Promise<DesignDNA> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const data = imageBase64.split(',')[1] || imageBase64;

  let prompt = `### TASK: DESIGN LOGIC EXTRACTION ###
  Analyze this fashion piece and extract its structural DNA. 
  Return JSON format matching:
  {
    "silhouette": "Description of the form",
    "materialMarkers": "Observed fabric properties",
    "constructionLogic": "How the garment is engineered",
    "aestheticEra": "Style influence",
    "complexity": "Low | Medium | High | Avant-Garde"
  }
  ### END TASK ###`;

  const parts: any[] = [{ inlineData: { data, mimeType: 'image/png' } }];

  if (heritageImageBase64) {
    const heritageData = heritageImageBase64.split(',')[1] || heritageImageBase64;
    parts.push({ inlineData: { data: heritageData, mimeType: 'image/png' } });
    prompt += `\n\n### HERITAGE MAPPING PROTOCOL ###
    Compare the first image with this archive and identify "Heritage References".`;
  }

  parts.push({ text: prompt });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts },
    config: { responseMimeType: "application/json" }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    throw new Error("DNA Analysis Failed");
  }
};

export const generateGarmentIllustration = async (config: GarmentConfig, customPatternDesc?: string, learnedLogic?: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const inprintDetail = customPatternDesc ? `Print: ${customPatternDesc.substring(0, 500)}` : `Base Color: ${config.color}`;
  
  const compositionPrompt = config.lowerBodyPiece !== 'None' 
    ? `FULL OUTFIT ENSEMBLE: Top piece is a ${config.type} paired with ${config.lowerBodyPiece}.`
    : `SINGLE PIECE: A standalone ${config.type}.`;

  const promptText = `ULTRA-HIGH RESOLUTION 8K technical fashion illustration for ${config.maison}.
  
  ### DESIGN DATA START ###
  - Target Gender/Category: ${config.category}${config.subCategory !== 'None' ? ` (${config.subCategory})` : ''}
  - Silhouette Type: ${config.category === 'Men' ? 'Masculine' : config.category === 'Women' ? 'Feminine' : 'Child'}
  - ${compositionPrompt}
  - Silhouette Details: ${config.neckline} neck, ${config.sleeve} sleeves, ${config.length} length.
  - Material: ${config.fabric}, ${inprintDetail}.
  - Fit: ${config.fit}.
  - DISPLAY: Presentation on a professional ${config.category === 'Men' ? 'MALE' : config.category === 'Women' ? 'FEMALE' : 'CHILD'} atelier mannequin.
  ### DESIGN DATA END ###
  
  Technical Aesthetic:
  - Crisp vector lines, professional atelier CAD sketch.
  - CRITICAL: The silhouette MUST be ${config.category === 'Men' ? 'MASCULINE with broad shoulders and straight lines' : config.category === 'Women' ? 'FEMININE with appropriate proportions' : 'CHILD-sized'}.
  - Ensure the garment accurately reflects traditional and modern ${config.category}'s fashion standards, specifically for ${config.type}.`;

  const parts: any[] = [{ text: promptText }];

  if (config.customPatternUrl && config.customPatternUrl.startsWith('data:')) {
    const base64Data = config.customPatternUrl.split(',')[1];
    parts.push({ inlineData: { data: base64Data, mimeType: 'image/png' } });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [{ parts }],
      config: { imageConfig: { aspectRatio: "3:4" } }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found");
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};

export const generateFromSketch = async (
  sketchBase64: string, 
  config: GarmentConfig, 
  mode: '2D' | '3D' = '2D',
  multiView: boolean = true
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const data = sketchBase64.split(',')[1] || sketchBase64;

  const prompt = `### TASK: SKETCH-TO-DESIGN TRANSFORMATION for ${config.maison} ###
  1. Target Mode: ${mode}
  2. Multi-View: ${multiView}
  3. Target Gender/Category: ${config.category}
  Transform this sketch into a MASTERPIECE 8K fashion render.
  Fabric=${config.fabric}, Color=${config.color}, Fit=${config.fit}, Piece=${config.type}.
  Ensure the silhouette and styling match the ${config.category} category.`;

  const response = await ai.models.generateContent({
    model: mode === '3D' ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data, mimeType: 'image/png' } },
        { text: prompt }
      ]
    },
    config: { imageConfig: { aspectRatio: "3:4" } }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Sketch transformation failed");
};

export const generate3DVisualization = async (config: GarmentConfig, sketchBase64?: string): Promise<string> => {
  if (sketchBase64) {
    return generateFromSketch(sketchBase64, config, '3D', true);
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `### TASK: 3D VOLUMETRIC FASHION VISUALIZATION for ${config.maison} ###
  Create a professional 3D CAD render of: ${config.category}'s ${config.type} in ${config.fabric}.
  Aesthetic: Unreal Engine 5 / Octane Render quality.
  Ensure the 3D model accurately represents the ${config.category} silhouette.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: prompt }] },
    config: { imageConfig: { aspectRatio: "3:4", imageSize: "2K" } }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("3D Visualization failed");
};

export const editGarmentImage = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const data = base64Image.split(',')[1] || base64Image;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data, mimeType: 'image/png' } },
        { text: `### EDIT INSTRUCTIONS ###: ${prompt}` }
      ]
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return base64Image;
};

export const generateProGarmentImage = async (prompt: string, size: '1K' | '2K' | '4K'): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: `MASTERPIECE FASHION SKETCH: ${prompt}` }] },
    config: { imageConfig: { aspectRatio: "3:4", imageSize: size } }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Pro image generation failed");
};

export const animateWithVeo = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const data = base64Image.split(',')[1] || base64Image;

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `Animate fashion illustration: ${prompt}`,
    image: { imageBytes: data, mimeType: 'image/png' },
    config: { numberOfVideos: 1, resolution: '1080p', aspectRatio: '9:16' }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  return `${downloadLink}&key=${process.env.API_KEY}`;
};

export const playTTS = async (text: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: text.substring(0, 1000) }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
    const audioBuffer = await decodeAudioData(decode(base64Audio), audioContext, 24000, 1);
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.start();
  }
};

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
