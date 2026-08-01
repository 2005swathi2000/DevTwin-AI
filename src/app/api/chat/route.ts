import { NextResponse } from "next/server";
import { askDigitalTwin } from "@/lib/engine/ai-service";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { query, repoId, apiKey } = body;

    if (!query) {
      return NextResponse.json({ error: "Query parameter is required" }, { status: 400 });
    }

    const aiMessage = await askDigitalTwin(query, repoId, apiKey);
    return NextResponse.json(aiMessage);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to process chat" }, { status: 500 });
  }
}
