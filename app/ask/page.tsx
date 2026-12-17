import { AskForm } from "@/components/ask-form";
import { getPortfolio, getSuggestedQuestions } from "@/lib/content";

export default function AskPage() {
  const portfolio = getPortfolio();
  return (
    <main className="page-shell page-main narrow">
      <header className="page-heading"><p className="eyebrow">Recruiter Q&A</p><h1>Ask about the record</h1></header>
      <AskForm suggestions={getSuggestedQuestions(portfolio)} />
    </main>
  );
}
