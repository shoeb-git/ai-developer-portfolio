import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell page-main">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The requested portfolio page is not available.</p>
      <Link className="button" href="/">Return home</Link>
    </main>
  );
}
