import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { Portfolio } from "@/content/schema";

export async function buildResumePdf(portfolio: Portfolio): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([612, 792]);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const { width, height } = page.getSize();
  let y = height - 48;

  const draw = (text: string, size = 10, font = regular, color = rgb(0.1, 0.1, 0.1)) => {
    page.drawText(text, { x: 48, y, size, font, color, maxWidth: width - 96 });
    y -= size + 6;
  };

  const profile = portfolio.profile;
  draw(profile.name, 22, bold);
  draw(profile.role, 13, bold);
  if (profile.location) draw(profile.location);
  y -= 8;
  draw("Profile", 12, bold);
  draw(profile.summary || "Portfolio record not yet provided.");
  y -= 6;
  draw("Skills", 12, bold);
  profile.skills.forEach((group) => draw(`${group.group}: ${group.items.join(", ")}`));
  y -= 6;
  draw("Experience", 12, bold);
  portfolio.experience.forEach((role) => {
    draw(`${role.title} — ${role.company}`, 11, bold);
    draw(`${role.start}${role.end ? ` to ${role.end}` : ""} · ${role.location}`);
    role.highlights.forEach((highlight) => draw(`• ${highlight}`));
  });
  y -= 6;
  draw("Education", 12, bold);
  profile.education?.forEach((item) => draw(`${item.degree} — ${item.institution}${item.graduation ? `, ${item.graduation}` : ""}`));
  profile.education?.forEach((item) => draw(item.detail));
  y -= 6;
  draw("Selected projects", 12, bold);
  portfolio.projects.forEach((project) => {
    draw(project.title, 11, bold);
    draw(project.summary);
  });
  return pdf.save();
}
