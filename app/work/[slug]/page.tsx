import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPortfolio, getProjectExternalLinks } from "@/lib/content";

export function generateStaticParams() {
  return getPortfolio().projects.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getPortfolio().projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const links = getProjectExternalLinks(project);
  return (
    <main className="page-shell page-main case-study">
      <header className="case-heading">
        <p className="eyebrow">Case study · {project.year}</p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>
      <div className="case-layout">
        <aside className="case-rail" aria-label="Project facts">
          <dl>
            <dt>Role</dt><dd>{project.role}</dd>
            <dt>Year</dt><dd>{project.year}</dd>
            <dt>Technologies</dt><dd>{project.technologies.join(", ")}</dd>
          </dl>
          {links.map((link) => <a className="button" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
        </aside>
        <article className="case-narrative">
          <section id="problem"><h2>Problem</h2><p>{project.problem}</p></section>
          <section id="architecture"><h2>Architecture</h2><p>{project.architecture}</p></section>
          <section id="technologies"><h2>Technologies</h2><p>{project.technologies.join(", ")}</p></section>
          <section id="implementation"><h2>Implementation</h2><p>{project.implementation}</p></section>
          {project.screenshots.length > 0 && (
            <section id="screenshots"><h2>Screenshots</h2>{project.screenshots.map((shot) => (
              <figure key={shot.src}><Image src={shot.src} alt={shot.alt} width={900} height={600} unoptimized /><figcaption>{shot.alt}</figcaption></figure>
            ))}</section>
          )}
          <section id="challenges"><h2>Challenges</h2><ul>{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section id="outcomes"><h2>Outcomes</h2><ul>{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></section>
          {project.decisions.length > 0 && <section><h2>Engineering decisions</h2>{project.decisions.map((decision) => <div key={decision.title}><h3>{decision.title}</h3><p>{decision.detail}</p></div>)}</section>}
        </article>
      </div>
      <Link className="back-link" href="/work">← Back to work</Link>
    </main>
  );
}
