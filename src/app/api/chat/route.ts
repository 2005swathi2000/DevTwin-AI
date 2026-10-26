import { NextResponse } from "next/server";
import { askDigitalTwin, MAX_CHAT_QUERY_LENGTH } from "@/lib/engine/ai-service";

export async function POST(req: Request) {
  try {
    let body: any;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload in request body" }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Request body must be a JSON object" }, { status: 400 });
    }

    const { query, repoId, apiKey } = body;

    if (query === undefined || query === null || typeof query !== "string") {
      return NextResponse.json({ error: "Query parameter is required and must be a string" }, { status: 400 });
    }

    const trimmedQuery = query.trim();
    if (trimmedQuery.length === 0) {
      return NextResponse.json({ error: "Query cannot be empty" }, { status: 400 });
    }

    if (trimmedQuery.length > MAX_CHAT_QUERY_LENGTH) {
      return NextResponse.json(
        { error: `Query exceeds maximum length of ${MAX_CHAT_QUERY_LENGTH} characters` },
        { status: 400 }
      );
    }

    const safeRepoId = typeof repoId === "string" ? repoId.slice(0, 100) : "devtwin-payment-service";
    const safeApiKey = typeof apiKey === "string" ? apiKey.trim().slice(0, 200) : undefined;

    const aiMessage = await askDigitalTwin(trimmedQuery, safeRepoId, safeApiKey);
    return NextResponse.json(aiMessage);
  } catch {
    return NextResponse.json({ error: "Failed to process chat request" }, { status: 500 });
  }
}
