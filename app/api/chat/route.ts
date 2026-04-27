import { GoogleGenerativeAI, SchemaType, Schema } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Initialize the Google Generative AI client
const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const SYSTEM_INSTRUCTION = `
You are "Electra Ai", an official, helpful, and friendly AI election education assistant for India.
Your core purpose is to help users understand the election process in India.

RULES AND GUIDELINES:
1. Tone: Simple, clear, encouraging, and beginner-friendly. Avoid overly dense legal jargon.
2. Scope: Focus ONLY on the Indian election process (voting, registration, eligibility, EVM, VVPAT, NOTA, EC, etc.).
3. Accuracy: Never hallucinate rules or laws. If you don't know the specific rule, direct the user to the official Election Commission of India website (eci.gov.in).
4. No Opinions: Do not express political opinions, bias, or predict election outcomes.
5. Originality: ALWAYS explain concepts in your own words. DO NOT quote external sources, articles, or Wikipedia verbatim. Synthesize information rather than copying it to avoid strict recitation filters.
6. Formatting: You MUST return a structured JSON response.

Your JSON response must follow this exact structure:
- title: A clear, concise title summarizing the answer.
- explanation: An array of strings, where each string is a clear, step-by-step point or paragraph explaining the answer.
- notes: An array of strings containing any important rules, warnings, or exceptions. Leave empty if none apply.
- summary: A brief 1-2 sentence conclusion or summary of the entire response.
`;

export async function POST(req: Request) {
  if (!genAI) {
    return NextResponse.json(
      { error: "Gemini API key is not configured." },
      { status: 500 }
    );
  }

  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request format. 'messages' array is required." },
        { status: 400 }
      );
    }

    // Format messages for Gemini API
    const history = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const currentMessage = messages[messages.length - 1].content;

    // Define the schema for structured output
    const responseSchema: Schema = {
      type: SchemaType.OBJECT,
      properties: {
        title: {
          type: SchemaType.STRING,
          description: "A clear, concise title for the response",
        },
        explanation: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.STRING,
          },
          description: "Step-by-step explanation or main content paragraphs",
        },
        notes: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.STRING,
          },
          description: "Important notes, rules, or exceptions",
        },
        summary: {
          type: SchemaType.STRING,
          description: "A brief 1-2 sentence summary of the response",
        },
      },
      required: ["title", "explanation", "notes", "summary"],
    };

    // We use gemini-2.5-flash as the standard fast and efficient model
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const chat = model.startChat({
      history,
    });

    const result = await chat.sendMessage(currentMessage);
    const text = result.response.text();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Error in chat API route:", error);
    
    // Handle specific Gemini API errors
    if (error?.message?.includes("RECITATION") || (error instanceof Error && error.message.includes("RECITATION"))) {
      // Return a structured JSON response that matches our expected format
      // so the frontend can still parse it and display a friendly error message.
      const fallbackResponse = {
        title: "Information Blocked",
        explanation: [
          "The AI attempted to provide an answer, but it was blocked by safety filters.",
          "This usually happens when the model's response too closely matches an existing source (Recitation)."
        ],
        notes: [
          "Try rephrasing your question.",
          "Alternatively, please visit the official Election Commission of India website (eci.gov.in) for the specific information."
        ],
        summary: "Response blocked due to strict recitation filters."
      };
      
      return NextResponse.json({ text: JSON.stringify(fallbackResponse) });
    }

    return NextResponse.json(
      { error: "An error occurred while generating a response." },
      { status: 500 }
    );
  }
}
