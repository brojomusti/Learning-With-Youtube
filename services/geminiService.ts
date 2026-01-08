
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { EducationalReport } from "../types";

export interface GeminiResponse {
  report: EducationalReport;
  groundingSources?: { title: string; uri: string }[];
}

export const generateEducationalReport = async (videoId: string): Promise<GeminiResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // Using Pro for complex reasoning and search integration
  const model = "gemini-3-pro-preview";
  
  const prompt = `
    You are an elite Educational Analyst and Content Transcriber. 
    Your task is to process the YouTube video with ID: ${videoId}.
    
    Step 1: Use Google Search to find the actual content, transcript, or detailed summaries of this video.
    Step 2: Generate a complete transcript if possible, or a highly detailed chronological summary.
    Step 3: Analyze the educational value: identify the main topic, break it into logical segments with summaries, list exactly 5 key learning points, and evaluate its relevance for students.
    Step 4: Create a 5-question multiple-choice quiz that strictly tests the key learning points. Each question must have 4 options and one clear correct answer.

    IMPORTANT: You MUST return your analysis as a valid JSON object. 
    
    Schema:
    {
      "transcript": "Full text or detailed chronological summary...",
      "topic": "Main theme...",
      "segments": [{"title": "Segment Name", "summary": "Detailed summary..."}],
      "keyLearningPoints": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5"],
      "relevanceEvaluation": "A professional assessment of how useful this is for learners...",
      "quiz": [
        {
          "question": "Question text?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": "The exact string of the correct option"
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      // Note: We avoid responseMimeType: "application/json" here because googleSearch 
      // sometimes adds grounding text that can break strict JSON parsing if not handled.
      // However, for the best reliability with this prompt, we'll ask for JSON in the text.
    }
  });

  const text = response.text;
  if (!text) throw new Error("The model failed to generate a response.");

  // Extract JSON from potential Markdown formatting
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  const jsonStr = jsonMatch ? jsonMatch[0] : text;
  
  try {
    const report = JSON.parse(jsonStr) as EducationalReport;
    
    // Extract grounding sources as required by the system instructions
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "Search Source",
      uri: chunk.web?.uri || ""
    })).filter((s: any) => s.uri) || [];

    return { report, groundingSources: sources };
  } catch (e) {
    console.error("JSON Parsing Error:", e, "Raw Text:", text);
    throw new Error("Failed to parse the educational report. The AI response was not in the expected format.");
  }
};
