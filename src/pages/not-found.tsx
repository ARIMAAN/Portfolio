import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { SectionHeading } from "../components/SectionHeading";
import monogram from "../media/monogram.svg";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="shell">
        <div className="not-found-card">
          <img src={monogram} width="46" height="32" alt="" />
          <SectionHeading as="h1">Page not found</SectionHeading>
          <p>The address may have changed. You can find my projects and contact details on the portfolio homepage.</p>
          <Link href="/" className="button button-primary"><ArrowLeft size={17} aria-hidden="true" /> Back to portfolio</Link>
        </div>
      </div>
    </main>
  );
}
