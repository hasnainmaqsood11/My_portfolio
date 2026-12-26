import Monogram from "@/components/Monogram";

export const metadata = { title: "Page not found | Hasnain Maqsood" };

export default function NotFound() {
  return (
    <main className="lost">
      <Monogram size={96} />
      <h1>This page doesn't exist</h1>
      <p>The link may be old, or the address has a typo.</p>
      <div className="actions">
        <a className="btn btn-primary btn-lg" href="/">Go to the home page</a>
        <a className="btn btn-lg" href="/#projects">See projects</a>
      </div>
    </main>
  );
}
