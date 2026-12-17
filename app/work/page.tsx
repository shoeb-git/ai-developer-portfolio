import Link from "next/link";
import { getPortfolio } from "@/lib/content";

export default function WorkPage() {
  const portfolio = getPortfolio();
  return (
    <main className="page-shell page-main">
      <header className="page-heading"><p className="eyebrow">Selected work</p><h1>Work</h1></header>
      {portfolio.projects.length ? (
        <div className="work-list">
          {portfolio.projects.map((project) => (
            <Link className="work-row" href={`/work/${project.slug}`} key={project.slug}>
              <span><strong>{project.title}</strong><span className="muted">{project.summary}</span></span>
              <span className="work-outcome">{project.technologies.join(" · ")}</span>
              <span className="year">{project.year}</span>
            </Link>
          ))}
        </div>
      ) : <p className="empty-copy">No projects have been added to the portfolio record.</p>}
    </main>
  );
}
