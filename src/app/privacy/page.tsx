import type { Metadata } from "next";
import { site, vattProduct } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";
import { isFilled, pageMetadata } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Privacy (draft)",
  description: `Draft privacy notice for the ${site.company} website.`,
  path: "/privacy/",
});

export default function PrivacyPage() {
  const owner = isFilled(site.legal.entityName) ? site.legal.entityName : site.company;
  const analytics = isFilled(site.analytics.plausibleDomain);
  return (
    <LegalPage title="Privacy notice">
      <p>
        This notice explains what information {owner} (&ldquo;we&rdquo;) handles when you visit {site.url}. It covers
        this website only. Sky Bridge, our product, has its own privacy information on{" "}
        <a href={vattProduct.url}>{new URL(vattProduct.url).host}</a>.
      </p>

      <h2>What this website collects</h2>
      <ul>
        <li>This website does not use cookies and does not require an account.</li>
        <li>
          {analytics
            ? "We use privacy-friendly, cookie-free analytics (Plausible) to count page views in aggregate. It does not identify you."
            : "We do not run analytics or tracking scripts on this website."}
        </li>
        <li>
          Like most web servers, our hosting may keep short-lived technical logs (such as IP address, time and page
          requested) to keep the site secure and working.
        </li>
      </ul>

      <h2>When you contact us</h2>
      <p>
        If you use the contact form or email us, we receive your name, email address and message. We use them only to
        reply to you and keep a record of the conversation. We do not sell this information or use it for advertising.
        {isFilled(site.contactEndpoint)
          ? " Form messages are delivered through a third-party form service, which processes them on our behalf."
          : ""}
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what information we hold about you, or ask us to correct or delete it, by writing to{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>Changes</h2>
      <p>If this notice changes, we will update this page.</p>

      {isFilled(site.legal.address) && (
        <>
          <h2>Who we are</h2>
          <p>
            {owner}, {site.legal.address}
          </p>
        </>
      )}
    </LegalPage>
  );
}
