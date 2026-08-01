import { NextResponse } from "next/server";
import { analyzeSoftwareImpact } from "@/lib/engine/impact-analyzer";
import { SAMPLE_REPOSITORIES } from "@/lib/engine/sample-repos";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { targetFile, repoId } = body;

    const repo = SAMPLE_REPOSITORIES.find(r => r.id === repoId) || SAMPLE_REPOSITORIES[0];
    const impactResult = analyzeSoftwareImpact(targetFile || "PaymentService.java", repo.graph);

    return NextResponse.json(impactResult);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Impact analysis failed" }, { status: 500 });
  }
}
