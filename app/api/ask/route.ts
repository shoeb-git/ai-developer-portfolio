import { z } from "zod";
import { buildPassages, getPortfolio } from "@/lib/content";
import { rankPassages } from "@/lib/retrieval";
import { composeAsk } from "@/lib/compose";
import { checkRateLimit } from "@/lib/rate-limit";
import { llmConfigured, rewriteAsk } from "@/lib/llm";

const schema = z.object({
  question: z.string().trim().min(2).max(1000),
});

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
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return Response.json(
      { error: "invalid_request", message: "Question must be 2–1000 characters." },
      { status: 400 },
    );
  }
  const portfolio = getPortfolio();
  const ranked = rankPassages(parsed.data.question, buildPassages(portfolio));
  const deterministic = composeAsk(parsed.data.question, ranked);
  if (llmConfigured()) {
    const rewritten = await rewriteAsk(
      parsed.data.question,
      ranked.map((passage) => ({ id: passage.id, text: passage.text })),
    );
    if (rewritten) {
      return Response.json({
        mode: "model",
        answer: rewritten.answer,
        citations: ranked
          .filter((passage) => rewritten.citationIds.includes(passage.id))
          .map((passage) => ({
            id: passage.id,
            title: passage.title,
            href: passage.href,
            excerpt: passage.text.length > 260 ? `${passage.text.slice(0, 257)}…` : passage.text,
          })),
        unknowns: rewritten.unknowns,
      });
    }
  }
  return Response.json(deterministic);
}
