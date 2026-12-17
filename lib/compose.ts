import type { RankedPassage } from "./retrieval";

export type AskResult = {
  mode: "retrieval";
  answer: string;
  citations: { id: string; title: string; href: string; excerpt: string }[];
  unknowns: string[];
};

export function composeAsk(question: string, ranked: RankedPassage[]): AskResult {
  if (ranked.length === 0) {
    return {
      mode: "retrieval",
      answer: "The portfolio record does not cover this question.",
      citations: [],
      unknowns: [question],
    };
  }
  const citation = ranked[0];
  const answer = `${citation.text} This answer is drawn from ${citation.title}.`;
  return {
    mode: "retrieval",
    answer,
    citations: ranked.map((passage) => ({
      id: passage.id,
      title: passage.title,
      href: passage.href,
      excerpt: passage.text.length > 260 ? `${passage.text.slice(0, 257)}…` : passage.text,
    })),
    unknowns: [],
  };
}
