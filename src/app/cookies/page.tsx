import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "How The Longevity Room website uses cookies.",
  path: "/cookies",
});

// TODO: the client must supply the cookie policy. Update this page if analytics or advertising tags are added.
export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      path="/cookies"
      intro={`This page explains how the ${site.name} website uses cookies. The full policy will be published before we open.`}
    >
      <p>This website does not set advertising or tracking cookies.</p>
      <p>
        Online booking is provided by Cliniko, which may set the cookies it needs to keep your booking session working.
      </p>
    </LegalPage>
  );
}
