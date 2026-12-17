import { buildPassages, getPortfolio } from "@/lib/content";
import { fitRequestSchema, scoreFit } from "@/lib/fit";
import { checkRateLimit } from "@/lib/rate-limit";
import { llmConfigured, rewriteFit } from "@/lib/llm";
import { rankPassages } from "@/lib/retrieval";

function ipFor(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")
    || "local";
}

export async function POST(request: Request) {
  if (!checkRateLimit(ipFor(request))) {
    return Response.json(
      { error: "rate_limited", message: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json(
      { error: "invalid_request", message: "The request body must be valid JSON." },
      { status: 400 },
    );
  }
  const parsed = fitRequestSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json(
      { error: "invalid_request", message: "Job description must be 40–8000 characters." },
      { status: 400 },
    );
  }
  const portfolio = getPortfolio();
  const deterministic = scoreFit(parsed.data.jobDescription, portfolio);
  if (llmConfigured()) {
    const ranked = rankPassages(parsed.data.jobDescription, buildPassages(portfolio));
    const rewritten = await rewriteFit(
      parsed.data.jobDescription,
      ranked.map((passage) => ({ id: passage.id, text: passage.text })),
    );
    if (rewritten) {
      return Response.json({
        ...deterministic,
        mode: "model",
        summary: rewritten.summary,
        talkingPoints: rewritten.talkingPoints,
      });
    }
  }
  return Response.json(deterministic);
}
