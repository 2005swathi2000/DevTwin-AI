import { NextResponse } from "next/server";
import { analyzeSoftwareImpact, sanitizeTargetFilePath } from "@/lib/engine/impact-analyzer";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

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

    const { targetFile, repoId } = body;

    if (targetFile !== undefined && typeof targetFile !== "string") {
      return NextResponse.json({ error: "targetFile must be a string" }, { status: 400 });
    }

    const safeTargetFile = sanitizeTargetFilePath(targetFile || "PaymentService.java");
    const safeRepoId = typeof repoId === "string" ? repoId.slice(0, 100) : "devtwin-payment-service";

    const repo = SAMPLE_REPOSITORIES.find((r) => r.id === safeRepoId) || SAMPLE_REPOSITORIES[0];
    const impactResult = analyzeSoftwareImpact(safeTargetFile, repo.graph);

    return NextResponse.json(impactResult);
  } catch {
    return NextResponse.json({ error: "Impact analysis failed" }, { status: 500 });
  }
}
