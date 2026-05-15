import { NextRequest, NextResponse } from "next/server";
import { analyzeUIScreenshot } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    const analysis = await analyzeUIScreenshot(image);
    
    return NextResponse.json(analysis);
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze image" },
      { status: 500 }
    );
  }
}
