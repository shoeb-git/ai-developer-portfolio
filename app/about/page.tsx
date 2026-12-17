import { getPortfolio } from "@/lib/content";

export default function AboutPage() {
  const portfolio = getPortfolio();
  const profile = portfolio.profile;
  return (
    <main className="page-shell page-main narrow">
      <header className="page-heading"><p className="eyebrow">About</p><h1>How I work</h1></header>
      {profile.status === "ready" ? (
        <>
          <p className="about-lead">{profile.summary}</p>
          <section><h2>Focus</h2><p>{profile.focus.join(", ")}</p></section>
          <section><h2>Seeking</h2><p>{profile.targetRoles.join(", ")}</p></section>
          {profile.education?.length > 0 && (
            <section><h2>Education</h2>{profile.education.map((item) => (
              <div className="education-row" key={`${item.degree}-${item.institution}`}><h3>{item.degree}</h3><p>{item.institution}{item.graduation ? ` · ${item.graduation}` : ""}</p><p className="muted">{item.detail}</p></div>
            ))}</section>
          )}
          {profile.certification?.length > 0 && (
            <section><h2>Certification</h2>{profile.certification.map((item) => <p key={item.name}><strong>{item.name}</strong> — {item.detail}</p>)}</section>
          )}
        </>
      ) : <p className="empty-copy">No biographical record has been added.</p>}
    </main>
  );
}
