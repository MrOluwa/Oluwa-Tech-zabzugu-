
import { GoogleGenAI } from "@google/genai";
import { OLUWA_TECH_INFO } from "../constants";

/**
 * Streams a response from the Gemini AI model.
 * Uses gemini-3-flash-preview for fast, reliable chat interactions.
 */
export const streamChatWithAssistant = async (
  message: string, 
  history: { role: 'user' | 'model'; text: string }[]
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";

  // Prepare contents array including history and current message
  const contents = [
    ...history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    })),
    { role: 'user', parts: [{ text: message }] }
  ];

  try {
    const responseStream = await ai.models.generateContentStream({
      model,
      contents,
      config: {
        systemInstruction: `You are the Official AI Assistant for Oluwa Tech. 
        Oluwa Tech is a technology empowerment hub in Zabzugu, Ghana, founded by Mr. Oluwa (Unilimo Lazarous Unibonkala).
        
        Your Goal:
        - Provide helpful, professional, and inspiring information.
        - Encourage users to join training programs (ICT Foundations, Web Dev, Hardware, etc.).
        - Promote IT Services (System dev, Consultation, Branding).
        
        Key Info:
        ${OLUWA_TECH_INFO}
        
        Tone: Friendly, tech-savvy, and community-focused. 
        Always provide the contact number (+233 557 751 280) if someone wants to enroll or needs business support.
        Keep responses concise and well-formatted.`,
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      },
    });

    return responseStream;
  } catch (error) {
    console.error("AI Streaming Error:", error);
    throw error;
  }
};
