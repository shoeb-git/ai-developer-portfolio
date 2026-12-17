import Link from "next/link";
import { getPortfolio } from "@/lib/content";

export default function ExperiencePage() {
  const portfolio = getPortfolio();
  return (
    <main className="page-shell page-main">
      <header className="page-heading"><p className="eyebrow">Training and engagements</p><h1>Experience</h1></header>
      {portfolio.experience.length ? (
        <div className="experience-list">
          {portfolio.experience.map((role) => (
            <article key={role.id}>
              <div className="experience-meta"><p>{role.start} – {role.end || "Present"}</p><p>{role.location}</p></div>
              <div><h2>{role.title}</h2><h3>{role.company}</h3><p>{role.summary}</p><ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                {role.projectSlugs.map((slug) => <Link className="text-link" href={`/work/${slug}`} key={slug}>Related project</Link>)}
              </div>
            </article>
          ))}
        </div>
      ) : <p className="empty-copy">No experience records have been added.</p>}
    </main>
  );
}
