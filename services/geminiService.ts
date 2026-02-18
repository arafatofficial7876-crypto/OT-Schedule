
import { GoogleGenAI, Type } from "@google/genai";
import { Operation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSurgeryInsights = async (operation: Operation) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a concise clinical summary and key considerations for this ENT procedure:
      Procedure: ${operation.procedure}
      Patient: ${operation.patientName}, Age: ${operation.priority}
      Notes: ${operation.notes || 'No specific notes provided.'}
      
      Focus on potential risks, required equipment, and estimated recovery time.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate AI insights at this time.";
  }
};

export const getScheduleOptimization = async (operations: Operation[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this ENT operation schedule and suggest improvements for theater efficiency or risk mitigation:
      ${JSON.stringify(operations, null, 2)}
      
      Suggest if any gaps can be filled or if specific surgeons have high workloads.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Optimization suggestions unavailable.";
  }
};
