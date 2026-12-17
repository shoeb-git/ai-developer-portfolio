import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { getPortfolio } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mohammad Shoeb Akthar — Software Engineering Portfolio",
    template: "%s — Mohammad Shoeb Akthar",
  },
  description: "Software engineering portfolio, training experience, projects, and recruiter tools.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const portfolio = getPortfolio();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Header
          fixture={portfolio.fixture}
          ready={portfolio.profile.status === "ready"}
          resumeHref={portfolio.profile.resumePdf || "/resume/file"}
          projects={portfolio.projects.map((project) => ({ title: project.title, slug: project.slug }))}
        />
        {children}
      </body>
    </html>
  );
}
