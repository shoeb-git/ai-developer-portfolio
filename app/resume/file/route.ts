import { getPortfolio } from "@/lib/content";
import { buildResumePdf } from "@/lib/resume-pdf";

export async function GET() {
  const portfolio = getPortfolio();
  if (portfolio.profile.status !== "ready") {
    return new Response("Resume unavailable", { status: 404 });
  }
  if (portfolio.profile.resumePdf) {
    return Response.redirect(portfolio.profile.resumePdf, 307);
  }
  const bytes = await buildResumePdf(portfolio);
  return new Response(new Uint8Array(bytes).buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="resume.pdf"',
    },
  });
}
