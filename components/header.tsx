"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { initializeTheme, setThemePreference, useTheme } from "./theme";
const links = [
  ["Work", "/work"],
  ["Experience", "/experience"],
  ["About", "/about"],
  ["Ask", "/ask"],
  ["Fit", "/fit"],
] as const;

export function Header({ fixture, ready, resumeHref, projects }: {
  fixture: boolean;
  ready: boolean;
  resumeHref: string;
  projects: { title: string; slug: string }[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const theme = useTheme();
  const [query, setQuery] = useState("");

  useEffect(() => {
    initializeTheme();
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (event.key === "Escape") {
        setCommandOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const toggleTheme = () => {
    setThemePreference(theme === "dark" ? "light" : "dark");
  };

  const commands = [
    ...links.map(([label, href]) => ({ label, href })),
    ...projects.map((project) => ({ label: project.title, href: `/work/${project.slug}` })),
  ].filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      {fixture && <div className="fixture-banner">Fixture content. Not a real candidate.</div>}
      <header className="site-header">
        <div className="header-inner">
          <Link className="wordmark" href="/" aria-label="Home">MSA</Link>
          <nav className="desktop-nav" aria-label="Primary">
            {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            {ready && (
              <a className="resume-link" href={resumeHref}>Resume</a>
            )}
            <button className="icon-button" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          <button className="menu-close" type="button" onClick={() => setMenuOpen(false)}>Close</button>
          <nav>
            {links.map(([label, href]) => <Link href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}
            {ready && (
              <a href={resumeHref} onClick={() => setMenuOpen(false)}>Resume</a>
            )}
          </nav>
        </div>
      )}
      {commandOpen && (
        <div className="command-backdrop" role="presentation" onMouseDown={() => setCommandOpen(false)}>
          <div className="command-menu" role="dialog" aria-modal="true" aria-label="Command menu" onMouseDown={(event) => event.stopPropagation()}>
            <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages and projects" aria-label="Search pages and projects" />
            <div className="command-results">
              {commands.map((item) => (
                <Link href={item.href} key={item.href} onClick={() => setCommandOpen(false)}>
                  {item.label}
                </Link>
              ))}
              {commands.length === 0 && <p>No matching destinations.</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
