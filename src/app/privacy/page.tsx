import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How The Longevity Room collects, uses and protects your personal and health information.",
  path: "/privacy",
});

// TODO: the client must supply a privacy policy reviewed for UK GDPR.
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy"
      intro={`This page explains how ${site.name} handles your information. The full policy will be published before we open.`}
    >
      <p>
        Health information you give us through booking and intake forms is stored in our secure clinical system and is
        only used to provide your care.
      </p>
      <p>We never sell your data. You can ask to see, correct or delete your information at any time by contacting us.</p>
    </LegalPage>
  );
}
