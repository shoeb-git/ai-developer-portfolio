import "server-only";
import { z } from "zod";

export function llmConfigured(): boolean {
  return Boolean(process.env.AI_API_KEY && process.env.AI_MODEL);
}

const askSchema = z.object({
  answer: z.string(),
  citationIds: z.array(z.string()),
  unknowns: z.array(z.string()),
});

const fitSchema = z.object({
  summary: z.string(),
  talkingPoints: z.array(z.string()),
});

async function rewrite<T>(schema: z.ZodType<T>, system: string, prompt: string): Promise<T | null> {
  if (!llmConfigured()) return null;
  const base = process.env.AI_BASE_URL || "https://api.openai.com/v1";
  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.AI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL,
        messages: [
          { role: "system", content: `${system} Return only valid JSON.` },
          { role: "user", content: prompt },
        ],
        temperature: 0,
        response_format: { type: "json_object" },
      }),
    });
    if (!response.ok) return null;
    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return null;
    return schema.parse(JSON.parse(content));
  } catch {
    return null;
  }
}

export async function rewriteAsk(question: string, passages: { id: string; text: string }[]) {
  return rewrite(
    askSchema,
    "Rewrite the answer using only the retrieved passages. Do not add employers, metrics, or skills.",
    JSON.stringify({ question, passages }),
  );
}

export async function rewriteFit(description: string, passages: { id: string; text: string }[]) {
  return rewrite(
    fitSchema,
    "Rewrite only the summary and talking points using the retrieved passages. Do not invent evidence.",
    JSON.stringify({ jobDescription: description, passages }),
  );
}
