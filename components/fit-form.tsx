"use client";

import { useState } from "react";

type Match = { id: string; title: string; href: string; score: number; evidence: string };
type Result = { mode: "retrieval" | "model"; summary: string; matches: Match[]; gaps: string[]; talkingPoints: string[] };

export function FitForm() {
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function submit(value = description) {
    const trimmed = value.trim();
    if (trimmed.length < 40) {
      setError("Enter at least 40 characters.");
      setStatus("idle");
      return;
    }
    setError("");
    setSubmitted(trimmed);
    setStatus("loading");
    setResult(null);
    try {
      const response = await fetch("/api/fit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription: trimmed }),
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
      <p className="idle-copy">Compare a role description against verified portfolio evidence. This description is not stored.</p>
      <form onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        <label htmlFor="job-description">Job description</label>
        <textarea id="job-description" value={description} onChange={(event) => setDescription(event.target.value)} minLength={40} maxLength={8000} />
        {error && <p className="inline-error" role="alert">{error}</p>}
        <button className="button primary" type="submit" disabled={status === "loading"}>{status === "loading" ? "Working" : "Compare"}</button>
      </form>
      <div className="result-region" aria-busy={status === "loading"}>
        {status === "loading" && <p>Checking the portfolio record.</p>}
        {status === "error" && <div className="error-state"><p>We could not complete the request.</p><button type="button" onClick={() => void submit(submitted)}>Retry</button></div>}
        {status === "success" && result && (
          <article>
            <p className="mode">{result.mode === "model" ? "Rewritten from the portfolio record" : "From the portfolio record"}</p>
            <p className="answer">{result.summary}</p>
            {result.matches.length > 0 && (
              <section><h2>Evidence</h2>{result.matches.map((match) => (
                <a className="match" href={match.href} key={match.id}><span><strong>{match.title}</strong><small>{match.evidence}</small></span><b>{match.score}</b></a>
              ))}</section>
            )}
            {result.matches.length === 0 && <p className="empty-copy">No positive evidence matches were found.</p>}
            {result.gaps.length > 0 && <section><h2>Gaps</h2><ul>{result.gaps.map((gap) => <li key={gap}>{gap}</li>)}</ul></section>}
            {result.talkingPoints.length > 0 && <section><h2>Talking points</h2><ul>{result.talkingPoints.map((point) => <li key={point}>{point}</li>)}</ul></section>}
          </article>
        )}
      </div>
    </div>
  );
}
