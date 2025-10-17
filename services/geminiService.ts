
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available from environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey });

export async function generateBio(name: string): Promise<string> {
    const prompt = `Write a short, cheerful, and professional bio for a frontend developer named ${name}. Write it in the first person. Keep it under 100 words. Focus on passion for technology, design, and problem-solving.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        const text = response.text;
        
        if (!text) {
          throw new Error("No text was generated.");
        }
        
        return text.trim();

    } catch (error) {
        console.error("Error generating content with Gemini:", error);
        throw new Error("Failed to communicate with the Gemini API.");
    }
}
