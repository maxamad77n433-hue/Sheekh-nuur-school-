
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is set in the environment.
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateLessonPlanIdea = async (subject: string, grade: number, topic: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("API Key not configured. Please contact your administrator.");
  }
  try {
    const prompt = `Generate a creative and engaging lesson plan idea for a grade ${grade} ${subject} class on the topic of "${topic}". Provide a brief objective, a fun activity, and an assessment method. Format the output as simple text, not markdown.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating lesson plan idea:", error);
    return "Failed to generate an idea. Please try again later.";
  }
};
