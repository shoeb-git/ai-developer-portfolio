"use client";

import { useState } from "react";

type Citation = { id: string; title: string; href: string; excerpt: string };
type Result = { mode: "retrieval" | "model"; answer: string; citations: Citation[]; unknowns: string[] };

export function AskForm({ suggestions }: { suggestions: string[] }) {
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [inlineError, setInlineError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function submit(value = question) {
    const trimmed = value.trim();
    if (trimmed.length < 2) {
      setInlineError("Enter at least 2 characters.");
      setStatus("idle");
      return;
    }
    setInlineError("");
    setSubmitted(trimmed);
    setStatus("loading");
    setResult(null);
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      if (!response.ok) throw new Error("request_failed");
      setResult(await response.json());
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="tool-page">
      {status === "idle" && (
        <div className="idle-copy">
          <p>Answers come from the portfolio record and may cite a source.</p>
          {suggestions.length > 0 && (
            <div className="suggestions">
              {suggestions.map((suggestion) => (
                <button type="button" key={suggestion} onClick={() => { setQuestion(suggestion); void submit(suggestion); }}>{suggestion}</button>
              ))}
            </div>
          )}
        </div>
      )}
      <form onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        <label htmlFor="question">Question</label>
        <textarea id="question" value={question} onChange={(event) => setQuestion(event.target.value)} minLength={2} maxLength={1000} />
        {inlineError && <p className="inline-error" role="alert">{inlineError}</p>}
        <button className="button primary" type="submit" disabled={status === "loading"}>{status === "loading" ? "Working" : "Ask"}</button>
      </form>
      <div className="result-region" aria-busy={status === "loading"}>
        {status === "loading" && <p>Checking the portfolio record.</p>}
        {status === "error" && (
          <div className="error-state"><p>We could not complete the request.</p><button type="button" onClick={() => void submit(submitted)}>Retry</button></div>
        )}
        {status === "success" && result && (
          <article>
            <p className="mode">{result.mode === "model" ? "Rewritten from the portfolio record" : "From the portfolio record"}</p>
            <p className="answer">{result.answer}</p>
            {result.citations.length > 0 && (
              <section><h2>Sources</h2>{result.citations.map((citation) => (
                <a className="citation" href={citation.href} key={citation.id}><strong>{citation.title}</strong><span>{citation.excerpt}</span></a>
              ))}</section>
            )}
            {result.unknowns.length > 0 && (
              <section><h2>Unknown</h2>{result.unknowns.map((unknown) => <p key={unknown}>{unknown}</p>)}</section>
            )}
          </article>
        )}
      </div>
    </div>
  );
}
