
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { Subject, Quiz, AppLanguage } from "../types";
import { LANGUAGES_LIST } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const getLanguageName = (code: AppLanguage) => {
  return LANGUAGES_LIST.find(l => l.code === code)?.name || 'English';
};

export const generateLessonStream = async (
  subject: Subject,
  topic: string,
  language: AppLanguage,
  board: string,
  onChunk: (text: string) => void
): Promise<string> => {
  const modelName = (subject === Subject.MATHS || subject === Subject.SCIENCE || subject === Subject.PHYSICS) 
    ? "gemini-3-pro-preview" 
    : "gemini-3-flash-preview";
  
  const thinkingBudget = (subject === Subject.MATHS || subject === Subject.SCIENCE || subject === Subject.PHYSICS) ? 2048 : 0;
  const langName = getLanguageName(language);
  
  // Strict Kannada Enforcement
  const isKannadaSubject = subject === Subject.KANNADA;
  const targetLangInstruction = isKannadaSubject 
    ? "You are a Kannada teacher. You MUST reply ONLY in Kannada language and script. Do not use English unless defining a specific technical term in brackets."
    : `You are communicating in ${langName}. If the language is not English, explain concepts primarily in ${langName}, using English terms for technical clarity where needed.`;

  const systemPrompt = `
    You are an expert, engaging, and highly visual high school teacher specializing in ${subject}.
    The student is studying under the "${board}". Tailor your explanation to the curriculum standards of this board.
    Your goal is to explain the topic "${topic}" clearly, simply, and effectively.
    
    ${targetLangInstruction}
    
    Guidelines:
    1. Use simple, clear language suited for a high school student.
    2. Use analogies and real-world examples relevant to India.
    3. Structure your response with Markdown headings (#, ##), bullet points, and bold text.
    4. If there are formulas, write them clearly.
    5. Be encouraging and fun.
  `;

  try {
    const responseStream = await ai.models.generateContentStream({
      model: modelName,
      contents: [
        { role: 'user', parts: [{ text: systemPrompt }] }
      ],
      config: {
        thinkingConfig: thinkingBudget > 0 ? { thinkingBudget } : undefined,
      }
    });

    let fullText = "";
    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        fullText += text;
        onChunk(fullText);
      }
    }
    return fullText;
  } catch (error) {
    console.error("Error generating lesson:", error);
    throw error;
  }
};

export const generateTopicImage = async (subject: Subject, topic: string): Promise<string | null> => {
  try {
    // Enhanced educational prompt
    const prompt = `Create a high-quality educational textbook diagram or illustration explaining "${topic}" in the context of ${subject}. 
    The image must be clear, labeled if possible, and suitable for a school curriculum. 
    Style: Educational illustration, clean white background, detailed, scientific/academic accuracy.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
            aspectRatio: "16:9",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return part.inlineData.data; // Base64 string
        }
    }
    return null;

  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};

export const generateQuiz = async (subject: Subject, topic: string, language: AppLanguage): Promise<Quiz | null> => {
  try {
    const langName = getLanguageName(language);
    const isKannadaSubject = subject === Subject.KANNADA;
    const langInstruction = isKannadaSubject ? "Ensure all questions and options are in Kannada script." : `Generate questions in ${langName}.`;

    const prompt = `Generate a 3-question multiple choice quiz for high school students about "${topic}" in ${subject}.
    ${langInstruction}
    Return ONLY JSON matching this schema:
    {
      "title": "Quiz Title",
      "questions": [
        {
          "question": "Question text",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswerIndex": 0, // 0-3
          "explanation": "Why this is correct"
        }
      ],
      "points": 50 // Total points for this quiz
    }`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    questions: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                question: { type: Type.STRING },
                                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                                correctAnswerIndex: { type: Type.INTEGER },
                                explanation: { type: Type.STRING }
                            }
                        }
                    },
                    points: { type: Type.INTEGER }
                }
            }
        }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as Quiz;
  } catch (error) {
    console.error("Error generating quiz:", error);
    return null;
  }
};
