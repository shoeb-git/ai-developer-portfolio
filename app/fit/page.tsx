import { FitForm } from "@/components/fit-form";

export default function FitPage() {
  return (
    <main className="page-shell page-main narrow">
      <header className="page-heading"><p className="eyebrow">Role fit</p><h1>Compare to a job description</h1></header>
      <FitForm />
    </main>
  );
}
