import type { Passage } from "./content";

export type RankedPassage = Passage & { score: number };

export function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9+#.]+/g)?.filter((term) => term.length > 1) ?? [];
}

export function rankPassages(question: string, passages: Passage[], limit = 5): RankedPassage[] {
  const questionTerms = new Set(tokenize(question));
  if (questionTerms.size === 0) return [];
  const ranked = passages.map((passage) => {
    const textTerms = new Set(tokenize(passage.text));
    let score = 0;
    for (const term of questionTerms) {
      if (textTerms.has(term)) score += 1;
      if (passage.terms.some((item) => tokenize(item).includes(term))) score += 3;
    }
    return { ...passage, score };
  });
  return ranked.filter((item) => item.score >= 2).sort((a, b) => b.score - a.score).slice(0, limit);
}
