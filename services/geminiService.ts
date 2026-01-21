
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Fix: Initialize GoogleGenAI with exactly process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSimulationResponse = async (history: ChatMessage[], patientContext: string) => {
  // Fix: Await generateContent directly
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: history.map(msg => ({
      parts: [{ text: msg.content }],
      role: msg.role === 'user' ? 'user' : 'model'
    })),
    config: {
      systemInstruction: `You are a patient in a medical simulation. Your context: ${patientContext}. 
      The user is a medical student practicing spiritual history taking (FICA/HOPE). 
      Act realistically. Don't be too easy. If they ask generic questions, give brief answers. 
      If they show empathy and use FICA/HOPE frameworks correctly, open up more.
      Reply in Traditional Chinese. Keep responses concise like a real conversation.`,
      temperature: 0.7,
    }
  });
  // Fix: Directly use .text property to access the generated text
  return response.text || "對不起，我現在無法回答。";
};

export const getFicaFeedback = async (studentNotes: string) => {
  // Fix: Direct usage of generateContent
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these medical student notes based on the FICA framework. 
    Notes: ${studentNotes}
    Identify what was covered (F-Faith, I-Importance, C-Community, A-Action) and what was missed. 
    Give constructive feedback in Traditional Chinese.`,
  });
  // Fix: Directly use .text property
  return response.text;
};
