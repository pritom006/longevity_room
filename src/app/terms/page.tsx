import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms and conditions for bookings and memberships at The Longevity Room.",
  path: "/terms",
});

// TODO: the client must supply the terms (bookings, cancellations, memberships).
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & conditions"
      path="/terms"
      intro={`The terms for bookings and memberships at ${site.name} will be published here before we open.`}
    >
      <p>
        If you have a question in the meantime, please{" "}
        <Link href="/contact" className="text-cream underline decoration-amber underline-offset-4">
          get in touch
        </Link>
        .
      </p>
    </LegalPage>
  );
}
