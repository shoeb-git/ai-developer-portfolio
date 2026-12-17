import { getPortfolio } from "@/lib/content";

export default function ResumePage() {
  const portfolio = getPortfolio();
  const profile = portfolio.profile;
  if (profile.status !== "ready") {
    return <main className="page-shell page-main"><h1>Resume</h1><p className="empty-copy">No resume record is available yet.</p></main>;
  }
  const href = profile.resumePdf || "/resume/file";
  return (
    <main className="resume-page">
      <p className="resume-note page-shell">This page is print-ready. <a href={href}>Download resume</a></p>
      <article className="resume-document">
        <header><h1>{profile.name}</h1><p>{profile.role}</p><p>{profile.location}</p></header>
        <section><h2>Profile</h2><p>{profile.summary}</p></section>
        <section><h2>Skills</h2>{profile.skills.map((group) => <p key={group.group}><strong>{group.group}:</strong> {group.items.join(", ")}</p>)}</section>
        <section><h2>Experience</h2>{portfolio.experience.map((role) => (
          <div className="resume-entry" key={role.id}><h3>{role.title} — {role.company}</h3><p>{role.start} – {role.end || "Present"} · {role.location}</p><ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
        ))}</section>
        {profile.education?.length > 0 && <section><h2>Education</h2>{profile.education.map((item) => (
          <div className="resume-entry" key={`${item.degree}-${item.institution}`}><h3>{item.degree}</h3><p>{item.institution}{item.graduation ? `, ${item.graduation}` : ""}</p><p>{item.detail}</p></div>
        ))}</section>}
        {profile.certification?.length > 0 && <section><h2>Certification</h2>{profile.certification.map((item) => <p key={item.name}><strong>{item.name}</strong> — {item.detail}</p>)}</section>}
        <section><h2>Selected projects</h2>{portfolio.projects.map((project) => (
          <div className="resume-entry" key={project.slug}><h3>{project.title}</h3><p>{project.summary}</p></div>
        ))}</section>
      </article>
    </main>
  );
}
