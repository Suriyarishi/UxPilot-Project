import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export async function analyzeUIScreenshot(base64Image: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    You are a professional UX auditor.
    Analyze this UI screenshot deeply.

    Provide:
    1. UX score out of 100
    2. Visual hierarchy issues
    3. CTA visibility problems
    4. Typography feedback
    5. Spacing consistency issues
    6. Accessibility concerns
    7. Color contrast feedback
    8. Clutter analysis
    9. User experience improvement suggestions

    Response format:
    Return a JSON object with the following structure:
    {
      "score": number,
      "hierarchy": string[],
      "cta": string[],
      "typography": string[],
      "spacing": string[],
      "accessibility": string[],
      "contrast": string[],
      "clutter": string[],
      "suggestions": string[]
    }

    Keep feedback short, structured, easy to understand, and actionable.
    Tone: Professional and modern.
  `;

  try {
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image.split(",")[1] || base64Image,
          mimeType: "image/png",
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response (sometimes Gemini wraps it in markdown)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
}
