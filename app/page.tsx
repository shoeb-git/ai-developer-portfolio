import Link from "next/link";
import { getPortfolio } from "@/lib/content";

export default function Home() {
  const portfolio = getPortfolio();
  const { profile } = portfolio;
  const ready = profile.status === "ready";
  const featured = portfolio.projects.filter((project) => project.featured);
  const resumeHref = profile.resumePdf || "/resume/file";

  return (
    <main>
      <section className="hero page-shell">
        <p className="eyebrow">Portfolio record</p>
        <h1>{ready ? profile.name : "Portfolio record"}</h1>
        {ready && <p className="role">{profile.role}</p>}
        <p className="summary">{ready ? profile.summary : "The candidate record has not been added yet."}</p>
        {ready && (
          <div className="meta-row">
            <span>{profile.location}</span>
            <span>{profile.availability}</span>
          </div>
        )}
        {ready && (
          <div className="actions">
            <a className="button primary" href={resumeHref}>Download resume</a>
            {profile.email && <a className="button" href={`mailto:${profile.email}`}>Email</a>}
          </div>
        )}
      </section>
      <section className="section page-shell" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        {ready && profile.skills.length ? (
          <div className="skill-grid">
            {profile.skills.map((group) => (
              <div key={group.group}><h3>{group.group}</h3><p>{group.items.join(" · ")}</p></div>
            ))}
          </div>
        ) : <p className="empty-copy">No verified skills have been added.</p>}
      </section>
      <section className="section page-shell" aria-labelledby="work-title">
        <div className="section-heading"><h2 id="work-title">Featured work</h2><Link href="/work">View all work</Link></div>
        {featured.length ? (
          <div className="work-list">
            {featured.map((project) => (
              <Link className="work-row" href={`/work/${project.slug}`} key={project.slug}>
                <span><strong>{project.title}</strong><span className="muted">{project.summary}</span></span>
                <span className="work-outcome">{project.outcomes[0] || "Project details"}</span>
                <span className="year">{project.year}</span>
              </Link>
            ))}
          </div>
        ) : <p className="empty-copy">No featured projects have been added.</p>}
      </section>
      <section className="section contact page-shell" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <div className="link-row">
          {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          {profile.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
          ))}
        </div>
      </section>
    </main>
  );
}
