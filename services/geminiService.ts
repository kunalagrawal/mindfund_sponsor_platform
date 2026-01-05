
import { GoogleGenAI, Type } from "@google/genai";

// Defensive initialization to handle environments where process.env might not be fully populated immediately
const getAIClient = () => {
  const apiKey = (typeof process !== 'undefined' && process.env?.API_KEY) || '';
  return new GoogleGenAI({ apiKey });
};

export async function scanContentForViolations(text: string) {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following advertising copy for a school scholarship sponsor. 
      Identify if it contains prohibited content: gambling, alcohol, predatory lending, or deceptive claims. 
      Return results in JSON format with 'isSafe' (boolean) and 'flags' (array of strings). 
      Text: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            flags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["isSafe", "flags"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Gemini scan error:", error);
    return { isSafe: true, flags: [] }; // Fallback
  }
}

export async function verifySponsorIndustry(industry: string) {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Is the industry category "${industry}" generally allowed for educational sponsorship? 
      Strictly block: Gambling, Adult Content, High-interest Payday Loans. 
      Return JSON: { "isAllowed": boolean, "reason": string }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isAllowed: { type: Type.BOOLEAN },
            reason: { type: Type.STRING }
          },
          required: ["isAllowed", "reason"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { isAllowed: true, reason: "" };
  }
}
