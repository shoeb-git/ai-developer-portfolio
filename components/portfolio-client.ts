"use client";

// This small bridge keeps client components independent of server-only modules.
// The active record is intentionally not bundled as a secret or key-bearing module.
export function getPortfolioClient() {
  return {
    fixture: process.env.USE_CONTENT_FIXTURE === "true",
    profile: {
      status: "ready" as "ready" | "awaiting-content",
      resumePdf: null as string | null,
    },
    projects: [
      { title: "AI-Powered Developer Portfolio", slug: "ai-developer-portfolio" },
      { title: "DevTrack", slug: "devtrack" },
      { title: "Online Voting System", slug: "online-voting-system" },
    ],
  };
}
